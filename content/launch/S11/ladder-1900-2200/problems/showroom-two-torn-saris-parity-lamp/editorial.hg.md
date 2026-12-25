## Samasya

**Do phati saris dhoondo, jab sawaal sirf ye batate hain ki list me theek ek hai ya nahi.**

```text
Input     Output
32 6 23   6 23
```

Sari 6 aur 23 ki positions (number minus 1) 5 aur 22 hain. Bit wale sawaal unka XOR 19 dete hain. Uska sabse upar ka bit 4 hai, aur wahan 0 sirf position 5 me hai, to agle sawaal 5 ko padhte hain.

## Samasya samjho

- `ask` tumhari list me phati saris ki parity batata hai.
- Position matlab sari number minus 1, isliye wo `B` bits me aati hai.
- Limit `2·B − 1` hai, yaani `n` ke logarithm ka lagbhag dugna.

> **Note:** Agar dono phati saris ek hi list me hon to lamp band rehta hai, jaise ek bhi na ho. Isliye seedha aadha-aadha karna bhatak jata hai.

## Hal tak pahuncho

### Example 1: aath saris ki rack

8 saris lo jinme 3 aur 7 phati hain, positions 2 aur 6. Bit 0 puchne par 0 milta hai, bit 1 par 0 (dono me hai) aur bit 2 par 1. To XOR 4 hai. Jin positions me bit 2 zero hai unme bit 0 pucho (jawab 0) aur bit 1 pucho (jawab 1). Ek position 2 hai, doosri 2 XOR 4, yaani 6.

**Kyun ye example?** Dono phati saris me bit 1 common hai, to wo sawaal khaali lagta hai. XOR dikhata hai ki wo sirf bit 2 me alag hain.

### Brute force

Saris ko ek-ek karke check karo. Isme n tak sawaal lagte hain, limit se bahut zyada.

### Optimal

"Jin positions me bit j on hai" wale set ka jawab dono positions ke XOR ka bit j hai, to `B` calls me XOR mil jata hai. Wo zero nahi hai. Uska sabse upar ka bit h lo. Theek ek phati position me bit h par 0 hai. Us class ke andar ek hi phati sari hai, isliye har sawaal "bit h zero hai aur bit j one hai" uska bit j padhta hai, h ke alawa har j ke liye. Ye `B − 1` calls hain. Doosri position ye wali XOR pehla result hai.

## Code likho

Input padho, `findTorn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:showroom-two-torn-saris-parity-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: doosre round me phir saare `B` bits puchna. Bit h pehle se 0 pata hai, aur use puchne se limit toot jati hai.

**Do chhupi cheezen hon to pehle pata karo wo kaise alag hain, phir ek alag bit se unhe alag karo.**
