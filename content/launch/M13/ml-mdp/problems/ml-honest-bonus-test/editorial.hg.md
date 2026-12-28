## Samasya

**Batao ki kya kamron ke marks har bonus ko samjhate hain, aur wo marks nikaalo.**

```text
Input       Output
2           YES
3 3 1.00    0.000000 2.000000 5.000000
0 1 2.00    NO
1 2 3.00
2 0 -5.00
3 3 1.00
0 1 2.00
1 2 3.00
2 0 -4.00
```

Marks 0, 2 aur 5 pehle loop ko samjhate hain. Doosra loop har chakkar mein 1 toffee deta hai, aur gamma 1 par marks hamesha har chakkar mein 0 dete hain.

## Samasya samjho

- Chaalein kamron ko dono dishaon mein jodti hain: ek sira pata ho to doosra mil jaata hai.
- Gamma 1 par poora group kisi bhi number se khisak sakta hai, isliye uska sabse chhota kamra 0 par rakha jaata hai.
- Gamma 1 se kam ho to loop aksar marks tay kar deta hai, isliye sabse chhota kamra 0 hona zaroori nahi.

> **Note:** Potential wale bonus surakshit hain kyunki kisi bhi raaste par wo kat jaate hain: sirf pehla aur aakhri mark bachta hai, raasta nahi.

## Hal tak pahuncho

### Example 1: discount wala akela loop

Gamma 0.9 lo, chaal 0 se 1 ka bonus 8 aur chaal 1 se 0 ka bonus -10. Kamre 0 ka mark x maano. Pehli chaal se kamre 1 ka mark (x + 8) / 0.9 hai. Doosri kehti hai 0.9 x - (x + 8) / 0.9 = -10. 0.9 se guna karo to 0.81 x - x - 8 = -9, isliye x = 1 / 0.19 = 5.263 aur kamre 1 ka 14.737 hai.

**Kyun ye example?** Gamma 1 se kam ho to loop koi azaadi nahi chhodta: x yahan 0 nahi hai.

### Brute force

n unknowns mein m equations likho aur elimination karo. 40,000 chaalon aur 80 kamron par ye saade loops mein lagbhag 250 million steps hain.

### Optimal

Group ke sabse chhote kamre se anjaan mark x ke saath shuru karo, yaani a = 1 aur b = 0. Chaal ke saath agla mark (mark + F) / gamma hai; ulti disha mein gamma guna mark minus F. Dono mein roop a x + b hi rehta hai. Bachi hui chaal factor guna x = rest deti hai. Sabse bada factor lo: 0 nahi hai to x tay, warna x = 0. Saari chaalon ki ek vectorised jaanch faisla karti hai.

## Code likho

Input padho, `find_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 + m) hai aur extra space O(n + m) hai.

Aam galti: x tay karke wahin ruk jaana. Doosra loop koi aur x maang sakta hai, aur tab table honest nahi hai.

**Anjaan ko saath le chalo, ek loop se use tay karo, aur saari chaalon se uski jaanch karwao.**
