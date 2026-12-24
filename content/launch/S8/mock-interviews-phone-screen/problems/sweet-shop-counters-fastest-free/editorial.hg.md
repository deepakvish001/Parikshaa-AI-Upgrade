## Samasya

**Ek line ko simulate karo aur batao aakhri bill kab khatam hua aur kis counter ne sabse zyada customers liye.**

```text
Input   Output
2 4     22 1
2 5
0 3
1 2
2 4
12 2
```

Counter 1 tez hai, to pehla customer wahan jaata hai. Teesre ko second 6 tak rukna padta hai. Counter 1 phir 14 tak busy hai, to chautha customer second 12 par counter 2 par jaata hai.

## Samasya samjho

- Line strictly aane ke kram me serve hoti hai.
- Koi counter khaali ho to customer tez counter ka intezaar nahi karta.
- Ek hi second par kai counters khaali ho sakte hain.

> **Note:** Times 32-bit integer ki range se bahar jaate hain.

## Hal tak pahuncho

### Example 1: do counters wala din

Speeds 3 aur 2 aur customers (0, 2), (0, 3), (6, 1) lo. Pehla counter 2 par 4 tak, doosra counter 1 par 9 tak. Second 6 par sirf counter 2 khaali hai, to wo teesre ko 8 tak leta hai. Aakhri bill 9 par khatam, aur counter 2 ne do liye.

**Kyun ye example?** Sabse baad me aane wala customer sabse baad me khatam nahi hota.

### Brute force

Har customer ke liye saare counters dekho. Dono 30000 hon to karib ek billion checks.

### Optimal

Khaali counters ko speed phir number wale heap me, aur busy ko finish second wale heap me rakho. Ghadi purani value aur arrival me se baad wali hai. Koi counter khaali na ho to sabse pehle finish par kood jao. Chunne se pehle ghadi tak khatam hue saare counters chhodo, phir best khaali wala nikaalo.

## Code likho

Input padho, `billingDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-shop-counters-fastest-fr-run]]

Time complexity O((n + c) log c) hai aur extra space O(c) hai.

Aam galti: sirf ek khatam hua counter chhodna, jisse saath khatam hua tez counter chhoot jaata hai.

**Khaali pasand ke hisaab se, busy time ke hisaab se, aur chunne se pehle sab chhodo.**
