## Samasya

**Same jagah wale sabse kam swaps batao jinse dono lines strictly increasing ho jayein, ya `-1` bolo.**

```text
Input        Output
5            1
1 5 4 8 9
2 3 6 7 10
```

Jagah 3 par 4 aur 6 hain, unse pehle 5 aur 3. Waise hi rakhne par aage ki line 5 se 4 par girti hai, isliye ye jagah swap hoti hai. Ek move kaafi hai.

## Samasya samjho

- Ek move sirf ek jagah badalta hai, aur do students apni lines badal lete hain.
- Strictly increasing ka matlab hai ki do barabar padosi allowed nahi.
- Kisi jagah ko do baar swap karne se kuch nahi hota, to har jagah ya to swap hoti hai ya nahi.

> **Note:** Koi jagah waise reh sakti hai ya swap honi chahiye, ye sirf theek pichhli jagah par kya hua us par tikta hai.

## Hal tak pahuncho

### Example 1: chaar jagah jahan pehla chunaav matter karta hai

Aage 1 8 10 12 aur peeche 6 3 5 7 hai. Jagah 1 ke baad jagah 2 waise nahi reh sakti, kyunki peeche ki line 6 se 3 par girti hai. To jagah 1 aur 2 ke chunaav ulte hone chahiye. Phir jagah 3 aur 4 ko jagah 2 jaisa hi chunaav chahiye. Jagah 1 ko waise rakhne me 3 moves lagte hain, aur sirf jagah 1 swap karne me 1.

**Kyun ye example?** Jo rule sirf majboori me swap karta hai wo yahan 3 deta hai, jabki best 1 hai.

### Brute force

Swap wali jagahon ke saare sets try karo aur dono lines check karo. `2^n` sets hain, jo 50000 jagahon ke liye namumkin hai.

### Optimal

Har prefix ke do numbers rakho: aakhri jagah waise ho to sabse kam moves, aur swapped ho to sabse kam moves. 0 aur 1 se shuru karo. Nayi jagah par agar dono lines seedhe badhti hain, to pichhle jaisa chunaav allowed hai. Agar har naya card doosri line ke aakhri card se bada hai, to ulta chunaav allowed hai. Jahan dono chalein wahan chhoti value lo. Agar dono me se koi number possible nahi, to jawab `-1` hai. Sirf pichhle do numbers chahiye. Jagahen batani hon to ye bhi yaad rakho ki har value kis pichhle chunaav se aayi.

## Code likho

Input padho, `minSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-swaps-to-raise-both-ro-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: dono checks ko `if` aur `else` maan lena. Dono ek saath sach ho sakte hain, tab dono try karne hain.

**Jab har item ka haan ya na wala chunaav ho aur sirf padosi judte hon, to har chunaav ki ek best value rakho.**
