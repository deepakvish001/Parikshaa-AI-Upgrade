## Samasya

**Tay karo ki kitne andaze bachte hain aur wo ek extra token nikaalo jo bade model ke chances ko exact rakhta hai.**

```text
Input           Output
1               1 1 0.500000
1 2 3
5 3 2
2 4 4
1 1 8
6 2 2
6 2 2
0 0
0.5000 0.4000
0.1000
```

Pehla andaza ratio 0.833 se pass hota hai, doosra 0.333 se fail, aur token 1 bache hisse se 0.5 chance ke saath aata hai.

## Samasya samjho

- Jo andaza bade model ko chhote se zyada pasand hai wo hamesha rakha jaata hai.
- Bacha hissa usi position ka hai jo refuse hui, aakhri position ka nahi.
- Har request ek naye token par khatam hoti hai, isliye koi call khaali nahi jaati.

> **Note:** Ye imaandaar kyun hai: token j rakhe gaye andaze ke roop mein min(p, q) chance se aata hai, aur bache hisse se bilkul max(p - q, 0) se. Dono mila kar p hai.

## Hal tak pahuncho

### Example 1: do words

p = 0.3, 0.7 aur q = 0.6, 0.4. Word 0 ka andaza 0.5 chance se rakha jaata hai; word 1 hamesha. Word 0 ka chance 0.6 guna 0.5 = 0.3 hai, jaisa p chahta hai. Baaki 0.3 poora word 1 ko jaata hai: 0.4 + 0.3 = 0.7.

**Kyun ye example?** Do words mein poora proof ek line mein aa jaata hai.

### Brute force

Loops se ek ek request karo. Sahi hai, par har step plain Python mein akele numbers chhoota hai.

### Optimal

Saare andaze ek saath test karo. Ek aakhri column jodo jo hamesha refuse kare; tab har row ka pehla refusal hi rakhe gayon ki ginti hai. `Q` mein ek zero row jodo, taaki sab rakhe jaane par p minus q khud p ho. Har request ki ek row lo, zero par kaato, sum se divide karo aur r se upar wala pehla running sum dhoondo.

## Code likho

Input padho, `check_guesses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B * k * V), all in array operations hai aur extra space O(B * k * V) hai.

Aam galti: Refusal ke baad p se token nikaalna. Chhote model ke pasand wale words ko doosra mauka milta hai aur wo zyada baar aate hain.

**p aur q ka common hissa rakho, aur baaki sirf usse nikaalo jo p mein abhi kam hai.**
