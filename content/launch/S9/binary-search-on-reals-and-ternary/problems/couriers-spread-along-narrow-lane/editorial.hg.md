## Samasya

**Wo sabse kam time batao jisme couriers kram badle bina kam se kam `gap` ke faaslon wali jagahon par pahunch sakein.**

```text
Input   Output
3 4     1.000000000
0 2 9
1 1 1
```

1 second ke baad -1, 3 aur 9 tak pahunchna mumkin hai, aur gaps 4 aur 6 hain.

## Samasya samjho

- `pos` left se right diya hai; barabar positions ho sakti hain.
- Courier `i` apni jagah se `speed[i] · T` ke andar kahin bhi khatam kar sakta hai.
- Jawab ek time hai, fraction ho sakta hai.

> **Note:** Gali ke ends nahi, to negative jagahein bhi theek hain.

## Hal tak pahuncho

### Example 1: ek hi jagah par teen couriers

Teen couriers 0 par hain, speed 1, gap 2. T = 2 par pehla -2, doosra 0 aur teesra 2 par jaata hai. Sab pahunch ke andar. T = 1 par pehla -1, doosra 1, aur teesre ko 3 chahiye, jo 1 se aage hai. To jawab 2 hai.

**Kyun ye example?** Sirf padosi dekhoge to T = 1 lagega. Poore group ko 2 chahiye.

### Brute force

Har pair ke beech wale couriers ke gaps bhi chahiye, to har pair ek time deta hai. Sabse bada sahi hai, par pairs 10^9 se zyada hain.

### Optimal

T chalta hai to bada T bhi chalega, isliye T bisect karo. Fixed T par courier i, pos − vT se pos + vT tak ja sakta hai. Pehle ko left end par rakho. Har agle ko apne left end aur pichhle plus gap me se bade par rakho. Left me khada hona right walon ki madad hi karta hai. Jagah right end se aage ho to T chhota hai. Sattar rounds kaafi hain.

## Code likho

Input padho, `spreadTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:couriers-spread-along-narrow-l-run]]

Time complexity O(n · 70) hai aur extra space O(1) hai.

Aam galti: sirf padosi pairs check karna, jisse ek lambi chain ka dabav chhoot jaata hai.

**Time minimise karna ho aur left se right check aasaan ho, to bisection plus greedy.**
