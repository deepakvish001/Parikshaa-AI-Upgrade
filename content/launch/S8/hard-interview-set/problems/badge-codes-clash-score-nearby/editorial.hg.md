## Samasya

**Zyada se zyada d door players ke wo pairs gino jinka XOR kam se kam k ho.**

```text
Input       Output
5 2 4       4
1 5 2 7 4
```

Sirf ek ya do jagah door wale pairs try hote hain. Saat me se chaar ka score 4 ya zyada hai.

## Samasya samjho

- Score XOR hai, difference nahi.
- Doori queue positions se naapi jaati hai.
- n = 100000 par ginti karib 5 billion tak ja sakti hai.

> **Note:** Har naye player ko bas ye jaanna hai ki pichhle d codes me kitne acche partner hain.

## Hal tak pahuncho

### Example 1: 3 bit ke codes

x = 5 (101) aur k = 3 (011) lo. k ka top bit 0 hai, to jinka XOR top bit 1 ho wo sab acche: codes 0 se 3. Agla bit 1 hai, to XOR bit 1 chahiye: 11 se shuru codes. Aakhri bit bhi 1: code 110, jiska XOR theek 3 hai, wo bhi gina jaata hai.

**Kyun ye example?** Isme poore blocks aur exact match dono dikhte hain.

### Brute force

Har player ko pichhle d players se milao. d n ke paas ho to karib 5 billion checks.

### Optimal

Har bit level par window codes ki har prefix ki ginti rakho. Naye code x ke liye k ke bits upar se neeche chalo. Agar k ka bit 0 hai, to jo code yahan XOR bit 1 banata hai (upar ke saare bits k ke barabar) wo k se bada hai, uski ginti jodo. k ke barabar wala prefix aage follow karo. Ant me theek k XOR wale codes jodo. Phir x daalo aur window se bahar gaya code hatao.

## Code likho

Input padho, `strongPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badge-codes-clash-score-nearby-run]]

Time complexity O(17 n) hai aur extra space O(2^17) hai.

Aam galti: exact match bhoolna, jisse sirf k se bade score gine jaate hain.

**XOR ko limit se upar ke bit se bit dar bit compare karo.**
