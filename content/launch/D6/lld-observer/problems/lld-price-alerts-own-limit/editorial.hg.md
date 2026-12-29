## Samasya

**Kai buyers ko daam batao, aur har ek khud tay kare ki kaunsa daam message ke laayak hai.**

```text
Input             Output
8                 yes
limit asha 500    yes
limit ravi 300    -
watch asha lamp   asha:lamp:450
watch ravi lamp   -
set lamp 800      asha:lamp:300 ravi:lamp:300
set lamp 450
set lamp 700
set lamp 300
```

450 par sirf asha ki limit aati hai. 700 uske alert ko phir taiyaar karta hai, aur 300 dono limits ke andar hai.

## Samasya samjho

- Board badlaav batata hai. Message ka faisla alert ka hai.
- "Upar jaane tak ek hi baar" ek yaad hai, aur wo har item ke liye alag rakhi jaati hai.
- Outbox bahar se diya jaata hai, isliye alert khud kabhi kuch print nahi karta.

> **Note:** Board watcher se kuch nahi poochta. Isiliye program ka `Echo`, jiski koi limit nahi, pehle din se chalta hai.

## Hal tak pahuncho

### Example 1: pyaaz par do alerts

Limits 30 aur 20 hain. Daam 25 aata hai: pehla alert bolta hai, doosra nahi. Phir 18: pehla ab bhi chup hai, kyunki use 30 se upar ka daam bataya hi nahi gaya, aur doosra bolta hai. Phir 40 dono ko taiyaar karta hai, aur 20 par dono bolte hain.

**Kyun ye example?** Do alerts wahi daam sunte hain aur phir bhi alag jawab dete hain.

### Brute force

Naam aur limit board mein rakho aur tulna wahin karo. Tab har buyer ki har ichchha ke liye board mein ek field chahiye, aur doosre niyam wala watcher aaye to board badalna padega.

### Optimal

`PriceBoard` ke paas daam hain aur har item ke watchers ki list. Wo sirf dekhta hai ki daam badla ya nahi. `LimitAlert` ke paas limit hai aur un items ka set jo abhi low hain. Limit se upar ka daam item ko set se nikaalta hai; kam daam use daalta hai, aur alert tabhi bolta hai jab wo pehle set mein nahi tha.

```text
  PriceBoard -------------->   «interface»
  watch, unwatch     0..*      PriceWatcher
  setPrice                  priceChanged(item, price)
                                ^          ^
                                |          |
                           LimitAlert     Echo (the program's)
                                |          |
                                v          v
                               «interface» Outbox
                            send(name, item, price)
```

## Code likho

Ek `PriceBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a command hai aur extra space O(watches + prices) hai.

Aam galti: Board ke andar hi chhaantna. Lagta hai calls bache, par phir alert ko upar wala daam bataya hi nahi jaata, isliye use pata nahi chalta ki wo phir bol sakta hai.

**Jiske paas khabar hai wo bataye; sunne wala tay kare ki uski keemat kya hai.**
