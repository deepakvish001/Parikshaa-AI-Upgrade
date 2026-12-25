## Samasya

**Ek walk maaf karke aakhri arrival ka sabse chhota possible minute nikaalo.**

```text
Input   Output
3       9
3 2
2 9
4 4
```

(2, 9), (4, 4), (3, 2) order me arrivals 11, 10 aur 11 hain. Pehla passenger cart le aur aakhir me chala jaye, to baaki 8 aur 9 par pahunchte hain, aur desk minute 9 par band hoti hai.

## Samasya samjho

- Order kuch bhi ho, desk `a_1 + ... + a_n` minute busy rehti hai, to jawab isse chhota nahi ho sakta.
- Passenger desk chhodne ke minute me apna walk jodkar pahunchta hai.
- Cart ek walk ko zero kar deti hai.

> **Note:** Cart use karne se kabhi nuksaan nahi hota, to use hamesha kisi ko de sakte hain.

## Hal tak pahuncho

### Example 1: dheere wale passenger ko ride do

(1, 10), (9, 9), (1, 1) lo. Walk se sorted arrivals 11, 19 aur 12 hain. Cart (9, 9) ko do: baaki 11 aur 3 par pahunchte hain, aur (9, 9) ka desk kaam minute 11 par khatam hota hai. Jawab 11 hai. Cart (1, 10) ko dene par bhi 18 bachta hai.

**Kyun ye example?** Sabse lamba walk (1, 10) ka hai, phir bhi (9, 9) ko cart dena bahut behtar hai.

### Brute force

Har order aur har rider try karo. Ye factorial time hai aur sirf 8 passengers tak chalta hai.

### Optimal

Bina cart ke, padosiyon ko swap karke dikhta hai ki lamba walk pehle aana chahiye. Rider ka walk 0 hai, to wo aakhir me hona chahiye, baaki sorted rehte hain. Sorted queue ke arrivals nikaalo. Place `j` wale ko hatane par pehle wale arrivals wahi rehte hain aur baad wale har ek `a_j` kam ho jata hai. Prefix maximum aur suffix maximum se har choice constant time me milti hai. Rider khud total desk time par pahunchta hai.

## Code likho

Input padho, `lastArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-golf-cart-check-in-desk-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: cart sabse lambe walk wale ko de dena, ya use jo sabse der se pahunchta hai.

**Pehle sort karo, phir socho ki ek item hatane se dono taraf kya badalta hai.**
