## Samasya

**Sorted requests ko har server ke liye ek hisse mein kaato taaki sabse der se khatam hone wala jitna ho sake utna jaldi ho, jab common shuruaat har server par ek baar padhi jaati hai.**

```text
Input     Output
1         2.500000
4 2
2 1
3 5 1 2
3 5 1 3
1 7
2 5 2
```

Server 0 ki speed 2 hai aur wo 5 se shuru hone wali teen requests leta hai: 5 tokens, 2.5 seconds. Har doosre cut mein kam se kam 3 lagte hain.

## Samasya samjho

- Input sorted nahi hai; sort tum karoge.
- Servers apne order mein rehte hain, aur hissa khaali ho sakta hai.
- Shuruaat har us server par dobara padhi jaati hai jise uski zaroorat hai.

> **Note:** Asli routers ye sirf mote taur par karte hain, kyunki requests aati rehti hain. Wo prompt ko us server par bhejte hain jiske paas uski sabse lambi shuruaat pehle se hai, jab tak wo bahut busy na ho.

## Hal tak pahuncho

### Example 1: teen requests, speeds 1 aur 1

Requests 1 1, 1 2 aur 1 3 mein 2, 1 aur 1 naye tokens hain. 2 seconds mein server 0 sirf pehli leta hai, server 1 sirf doosri, aur ek bach jaati hai. 3 seconds mein server 0 do leta hai, aur server 1 aakhri ke liye 2 padhta hai. Jawab 3 hai.

**Kyun ye example?** Do servers ke liye kul 4 hai, par 2 seconds kaafi nahi: opening do baar padhi jaati hai.

### Brute force

Har server ke liye har cut try karo aur shuruaatein sets mein gino. 20,000 requests aur 2,000 servers ke saath koi ummeed nahi.

### Optimal

Dictionary order mein request jo kuch pehle wali requests ke saath share karti hai, wo apne padosi ke saath bhi share karti hai. Isliye naye tokens ke running sums se kisi bhi hisse ka work milta hai: pehli request ki poori length plus baaki ka sum. Andaaze ke time mein har server utni le jitni fit hon. Zyada lene se kabhi nuksaan nahi, kyunki chhote baaki ka work kabhi zyada nahi hota. Phir andaaze ko aadha karo.

## Code likho

Input padho, `least_time` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L log n + 60 · s · log n), where L is the number of all tokens hai aur extra space O(L) hai.

Aam galti: Sirf running sums lena. Hisse ki pehli request ka us server par koi padosi nahi hai aur wo apni poori length ki padti hai.

**Sort karke barabar openings ko saath lao, phir time ka andaaza lo aur jitna fit ho utna bharo.**
