## Samasya

**Kaunsi class aisa `[]` deti hai jo fine likh sake aur aisa `[]` bhi jo sirf padhe?**

```text
Input         Output
5             35
add asha 20   2
add ravi 5    2
add asha 15
look asha
size
```

`asha` `20` ke saath add hoti hai aur doosre `add` se `35` ho jaati hai; `ravi` `5` ke saath add hota hai. To look `35` print karta hai, size `2` hai, aur aakhri line size dobara batati hai.

## Samasya samjho

- Program mein har read `const` reference se hota hai, isliye const operator chalna chahiye.
- Naye naam par write karne se wo ban jaata hai, chahe likha hua amount `0` ho.
- `copy` sirf target naam banata hai, source kabhi nahi.

> **Note:** compiler do operators mein se isse chunta hai ki object const hai ya nahi, is se nahi ki aap assign kar rahe ho.

## Hal tak pahuncho

### Example 1: ek naam jo sirf dekha gaya

Khaali se shuru karo. `look om` const operator chalata hai, kuch nahi milta aur `0` print hota hai; size `0` hi rehta hai. `add om 3` doosra operator chalata hai: `om` `0` ke saath insert hota hai, us number ka reference wapas aata hai, aur `+= 3` map ke andar wala number badalta hai. Ab `look om` `3` print karta hai.

**Kyun ye example?** ek hi brackets ne do alag kaam kiye, aur sirf ek ne register badhaya.

### Brute force

Naam aur amount ke pairs ka vector rakho aur naam ek ek karke milao. Lagbhag `40000` alag naam hon to har command hazaaron entries chalti hai, kul `10^8` se zyada comparisons, jo bahut slow hai.

### Optimal

Ek `map<string, int>` rakho. Non-const operator `fines[name]` deta hai, jo naye naam ke liye zero insert karta hai aur reference deta hai, isliye `+=` aur `=` stored number par chalte hain. Const operator `find` call karta hai, jo kabhi insert nahi karta, aur amount ki copy ya `0` deta hai. Wahan value return karne se koi read ke raaste register nahi badal sakta.

## Code likho

Ek `FineRegister` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: `lower_bound` use karke key check karna bhool jaana, to gayab naam par agle naam ka amount dikhta hai.

**Likhne walon ko reference do, padhne walon ko value, aur `const` ko unmein se chunne do.**
