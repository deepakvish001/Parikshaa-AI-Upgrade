## Samasya

**Sahi jagah cut bolkar safal take tak ke sabse kam expected minutes nikalo.**

```text
Input     Output
4 4 2     6.000000
1 1 100
1 2
2 3
2 4
3 4
```

Bina cut ke slow mark 3 average ko 52 minute banata hai. Wahan cut karne par take 3 minute ka hai aur aadhi baar safal, to 6.

## Samasya samjho

- Cut karne me `r` minute lagte hain aur mark 1 par lautte hain.
- Kharab mark par cut majboori hai.
- Lakshya saare takes milakar best expected total hai.

> **Note:** Raaste sirf bade number par jaate hain, to ek take ek backward pass se ho jaata hai.

## Hal tak pahuncho

### Example 1: aisa jaal jisse kabhi nikalna faayde ka hai

Mark 1 me 2 minute lagte hain aur wahan se ant ya mark 2 par jaate hain, jisse ant tak 30 minute lagte hain, aur r 4 hai. Kabhi cut na karo to average 2 + 15 = 17. Mark 2 par cut karo to take 2 + 2 = 4 minute leta hai aur aadha chance, yaani 8.

**Kyun ye example?** Isse dikhta hai ki haar maan lena poora karne se sasta ho sakta hai.

### Brute force

Cut wale marks ka har set try karo: 2 ki power 20000 niyam namumkin hain.

### Optimal

Tay niyam me ek take average `A` minute leta hai aur `S` probability se safal hota hai. Takes independent hain, to total `A/S` hai. Niyam value `X` se behtar tabhi hai jab `A - S X` negative ho. Ise ant se mark dar mark minimise kar sakte hain: `A - r ≥ S X` ho to cut. Chune hue niyam ka ratio naya `X` banao aur tab tak dohrao jab tak girta rahe. Har round sachmuch sudhaarta hai, niyam ginti ke hain, aur aam taur par kuchh rounds me khatam. `S` ko positive hisson ke jod ke roop me rakhne se safalta rare hone par bhi accuracy rehti hai.

## Code likho

Input padho, `takeMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-film-take-cut-and-restar-run]]

Time complexity O(k (n + m)), k is the number of rounds, usually below 10 hai aur extra space O(n + m) hai.

Aam galti: cut ki keemat me latest jawab baar baar rakhna, jo safalta rare hone par reng-ta hai.

**Restart ho to ratio minimise karo: guess karo, `A - S X` minimise karo, aur dohrao.**
