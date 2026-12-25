## Samasya

**Har din wo sabse gehra point batao jiske neeche ya jis par kam se kam m complaint points hon.**

```text
Input         Output
7 2           2
1 1 2 2 3 3   1
3 2 4 5 6
3 3 4 5 6
```

Depth-first order me complaints 4, 5, 6 hain. Do ki windows hain (4, 5) jo point 2 par milti hai aur (5, 6) jo point 1 par. Point 2 zyada gehra hai.

## Samasya samjho

- Point khud ko aur usse aage ki saari supply cover karta hai.
- Depth point 1 se lines me gini jaati hai.
- Ek din ke complaint points saare alag hain.

> **Note:** Barabar gehre covering points ke subtrees alag hote hain, to tie ke liye sirf number compare karna hai.

## Hal tak pahuncho

### Example 1: alag switches ke neeche do groups

Point 1 se 2 aur 3 ko, point 2 se 4 aur 5 ko, aur point 3 se 6 ko supply milti hai. Complaints 4, 5 aur 6 se hain aur m = 2. Depth-first order 4, 5, 6 hai. Window (4, 5) point 2 deti hai, window (5, 6) point 1, to jawab 2 hai.

**Kyun ye example?** Sirf depth-first order ke padosi hi gehra meeting point de sakte hain.

### Brute force

Har din har point ke neeche ki complaints gino. 40000 points aur 20000 dino par 80 crore steps.

### Optimal

Kisi bhi switch ke neeche ke points depth-first order me ek bina toota block hote hain. Switch agar kam se kam m complaints cover karta hai, to sorted list ki m bagal wali complaints uske block me hain. Unka lowest common ancestor switch par ya neeche hai aur sab m ko cover karta hai. Ye ancestor window ke pehle aur aakhri point ka ancestor hi hai. Isliye m ki saari windows me sabse gehra jawab hai. Order subtree sizes se bina recursion ke banao.

## Code likho

Input padho, `deepestSwitch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:deepest-switch-with-m-complain-run]]

Time complexity O((n + K log K) log n), K is the total number of complaints hai aur extra space O(n log n) hai.

Aam galti: complaint points ko unke apne number se sort karna.

**Subtree tree order me ek range hai, to sorted list se m ko window se chuno.**
