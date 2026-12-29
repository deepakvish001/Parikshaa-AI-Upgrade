## Samasya

**Order ko uske steps se le jaao aur jo hua use wapas lo, aur jo undo fail hua use mat chhupao.**

```text
Input              Output
7                  ok
step o1 pay 0 1    ok
step o1 pack 0 0   ok
step o1 ship 1 0   stuck
run o1             ship
failed o1          pay
stuck o1           stuck
state o1
```

Ship fail hota hai. Pack undo ho jaata hai, pay ka undo fail hota hai, aur order `stuck` batata hai aur pay ka naam leta hai.

## Samasya samjho

- Jo step fail hua usne kuch nahi kiya, isliye sirf usse pehle wale steps undo hote hain.
- Ek undo fail ho to baaki ki koshish nahi rukni chahiye.
- `stuck` ek sachchi state hai: kisi ko phir koshish karni hai ya dekhna hai.

> **Note:** Saga wahan kaam aata hai jahan ek commit sab kuch nahi sambhalta: paise, parcel aur mail alag systems mein hain, isliye har step apna wapas aane ka raasta saath laata hai.

## Hal tak pahuncho

### Example 1: school ki trip

Bus book karo, lunch book karo, tickets kharido. Tickets fail hote hain. Pehle lunch cancel karte hain, par koi phone nahi uthata, isliye lunch atka hua rakha jaata hai. Bus phir bhi cancel hoti hai. Retry sirf lunch ko phone karta hai, aur phir trip undone hai.

**Kyun ye example?** Bus dikhati hai ki undo fail hone ke baad bhi kaam kyun chalta rehta hai.

### Brute force

Andar andar if wala ek lamba method, jisme har branch apne se pehle wale steps undo kare. k steps par lagbhag k² undo call ho jaate hain, aur fail hue undo ko likhne ki jagah nahi hoti.

### Optimal

Har step `act` aur `undo` wala object hai. Ek private method di hui list ko undo karta hai aur jo fail hue unhe rakhta hai; `run`, `cancel` aur `retry` use bas alag list dete hain. Baar baar koshish karna saga ka kaam nahi: `Patient` kisi bhi step ko lapet leta hai aur khud step jaisa dikhta hai.

```text
   Saga ------ steps, stuck ------> «interface» Step <-----+
   add, run, cancel,        0..*     name(), act(),        |
   retry, state,                     undo()                | 1
   failedAt, stuck                    ^        ^           |
                                      |        |           |
                                   Errand   Patient -------+
                             (the program's)  tries

   new -> done -> undone or stuck      (cancel)
   new -> undone or stuck              (a step failed)
   stuck -> undone                     (retry)
```

## Code likho

Ek `Saga` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a run, a cancel or a retry of k steps hai aur extra space O(k) hai.

Aam galti: Atke steps ke sirf naam rakhna, ya pehle fail hue undo par ruk jaana. Pehle case mein phir koshish nahi ho sakti, doosre mein paise kate rehte hain aur kisi ko pata nahi chalta.

**Har step ka wapas aane ka raasta socho, aur raasta band ho to saaf bolo.**
