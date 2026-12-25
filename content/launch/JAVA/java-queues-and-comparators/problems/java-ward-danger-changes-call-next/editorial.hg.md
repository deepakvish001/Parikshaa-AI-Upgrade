## Samasya

**Scores badalte rahein to hamesha sabse zyada score wale patient ko kaise bulayein?**

```text
Input         Output
5             7
arrive 7 10   3
arrive 3 20
change 7 15
call
call
```

Patient 7, 10 se 25 par jaata hai aur 20 wale patient 3 se aage nikal jaata hai.

## Samasya samjho

- Change arrival time wahi rakhta hai, to tie par asar sirf score se hota hai.
- Bulaaya gaya ya gaya hua id phir aa sakta hai; wo nayi visit hai naye arrival time ke saath.

> **Note:** score `int` ki range paar kar sakta hai.

## Hal tak pahuncho

### Example 1: sahi dikhne wali purani entry

Patient 1, 5 ke saath aata hai aur chala jaata hai. Patient 2, 5 ke saath aata hai, phir patient 1 dobara 5 ke saath. Heap mein patient 1 ki pehli entry ab bhi hai, sabse purani. Map nayi entry ko point karta hai, to purani chhod di jaati hai aur patient 2 bulaaya jaata hai.

**Kyun ye example?** sirf score compare karte to purani entry maan lete aur patient 1 ko bula dete.

### Brute force

Wait karne walon ko map mein rakho aur har call par sab dhoondo. Ye quadratic hai.

### Optimal

Heap items ko tabhi compare karti hai jab unhe andar ya bahar le jaati hai. Andar pade item ka field badlo to heap ko pata nahi chalta, aur aage ke jawab galat hote hain. `remove` ke baad `offer` sahi hai, par `remove` poora array dhoondta hai. Lazy entries sasti hain: har arrive aur change naya object offer karta hai, aur `HashMap` har id ka current object rakhta hai. `call` poll karta hai aur entry tabhi maanta hai jab wo wahi object ho jo map mein hai. `leave` sirf map se hatata hai. Har entry zyada se zyada ek baar poll hoti hai, isliye kul kaam kam hai.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: queue mein pade object ka score badalna aur sochna ki queue khud dobara sort ho jaayegi.

**Heap ke andar ki cheez mat hilao; naya sach jodo aur purana ignore karo.**
