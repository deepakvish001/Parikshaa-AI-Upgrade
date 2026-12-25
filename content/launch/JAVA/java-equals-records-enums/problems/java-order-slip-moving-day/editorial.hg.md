## Samasya

**Booked order apna din kaise badle aur phir bhi map mein mile?**

```text
Input          Output
4              1
1 asha 5 300   moved
2 1 8          300
3 asha 8       -1
3 asha 5
```

Akela order din 5 se din 8 par jaata hai. Din 8 ki nayi key use dhoondh leti hai, aur din 5 ki key ko kuch nahi milta.

## Samasya samjho

- `move` ko wahi object milta hai jo map ke andar key hai.
- Hash code din ko use karta hai, isliye din badalne se hash badalta hai.

> **Note:** target din usi customer ke doosre order ne le rakha ho sakta hai, tab kuch nahi badalta.

## Hal tak pahuncho

### Example 1: chupchaap gum hona

`jai` ko din 2 par amount 40 ke saath book karo. Map entry ko `jai` aur 2 ke hash se rakhta hai. Ab sirf `setDay(9)` call karo: entry abhi bhi purane hash par rakhi hai. Din 9 ka lookup doosri bucket mein dhoondhta hai, aur din 2 ka lookup entry tak pahunchta hai par `equals` kehta hai din alag hain. Order map mein hai aur koi us tak nahi pahunch sakta.

**Kyun ye example?** ye dikhata hai ki koi exception warn nahi karti.

### Brute force

List rakho aur har order compare karo. Tab din badalna bekhatar hai, par har request list par chalti hai, 60000 requests ke liye bahut slow.

### Optimal

Pehle check karo ki naye din wali nayi key booked to nahi. Nahi hai to key ka purana hash rehte purani entry `remove` karo, `setDay` call karo, aur wapas `put` karo. Har step ek hash lookup hai.

## Code likho

Ek `OrderBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: pehle din badalna aur baad mein `remove` call karna; remove nayi bucket mein dekhta hai aur kuch nahi karta.

**Key badalni nahi chahiye; badalni hi ho to pehle use map se nikaalo.**
