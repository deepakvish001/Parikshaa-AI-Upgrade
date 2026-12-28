## Samasya

**Har page ko thode se sabse chhote hash values mein samet do, unke bands se sambhav judwa dhoondho, aur estimate ko sach se milao.**

```text
Input              Output
1                  1
3 2 2              0 1 1.000000000 1.000000000
1 2 5 1000000000
0 1 3 7
3 1 2 3
4 1 2 3 1
2 2 9
```

Page 1 wahi page 0 hai jisme ek piece do baar likha hai. Set ke roop mein dono barabar hain, isliye chaaron numbers milte hain aur dono shares 1 hain.

## Samasya samjho

- Set ka minimum na kram dekhta hai na dohraav.
- Candidate phir bhi alag ho sakta hai: bands sirf pairs sujhate hain.
- Product 2^62 se neeche rehta hai, isliye `int64` kaafi hai aur `int32` nahi.

> **Note:** Asli faayda laakhon pages par hai; yahan 200 pages ki limit sirf output chhota rakhne ke liye hai.

## Hal tak pahuncho

### Example 1: teen teen ke do sets

S = {1, 2, 4} aur T = {2, 4, 5}: 4 mein se 2 pieces saanjhe hain, isliye J = 0.5. Agar function chaaron mein 2 ya 4 ko pehle rakhe to dono minimum barabar hain; 1 ya 5 pehle aaye to alag. Isliye achha random function 2/4 chance se sehmat hota hai.

**Kyun ye example?** Ye chaar cases mein dikhata hai ki estimate J ki taraf kyun jaata hai.

### Brute force

Saare pairs ke signatures milane ka kharch n² · H hai. Das laakh pages par ye pahunch se bahar hai.

### Optimal

Saare pages jodo, har function ke liye lambe array ko ek baar hash karo aur `reduceat` se har hisse ka minimum lo. Har band ke liye ek nayi dictionary uske numbers ke tuple se ab tak dekhe pages tak jaati hai; us shelf par pehle se rakha har page naye page ka candidate hai. Sirf candidates ki sets poori compare hoti hain. r rows aur b bands ke saath samaanta J wala pair $1 - (1 - J^r)^b$ chance se milta hai.

## Code likho

Input padho, `find_twins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H · total + bands · n + the work on the candidates) hai aur extra space O(total + n · H) hai.

Aam galti: Saare bands ke liye ek hi dictionary. Alag functions ke barabar numbers pages ke baare mein kuch nahi batate.

**Random hashes ka minimum union se ek nishpaksh draw hai, aur barabar draws samaanta naapte hain.**
