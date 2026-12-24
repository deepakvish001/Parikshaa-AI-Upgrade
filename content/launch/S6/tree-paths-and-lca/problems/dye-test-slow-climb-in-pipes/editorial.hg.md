## Samasya

**Wo minute batao jab aakhri joint ko rang milta hai.**

```text
Input            Output
7                8
1 2 3 4 5 -1 6
4 3
```

Sample 1 me har chadhai 3 minute leti hai. Rang joint 2 par 3 aur pump par 6 minute me pahunchta hai. Joint 5 ko 4 par milta hai. Pump se neeche har pipe 1 minute leta hai, to joint 6 ko 8 par.

## Samasya samjho

- Har pipe ek joint ko uske parent se jodta hai.
- Kharcha chalne ki disha tay karti hai, pipe nahi.
- Jawab sabse bada pahunchne ka minute hai, pipes me sabse lamba raasta nahi.

> **Note:** Sabse zyada pipes door wala joint aakhri ho, ye zaroori nahi. Zyada chadhai wala chhota raasta zyada time le sakta hai.

## Hal tak pahuncho

### Example 1: chadhai banaam utraai

`1 2 3 4 5`, s = 5, u = 10 lo. Rang 2 par minute 10 par chadhta hai, 4 par 11 par utarta hai, 1 par 20 par chadhta hai aur 3 par 21 par utarta hai. Jawab 21.

**Kyun ye example?** Dono tarah ke steps aate hain, aur joint 3 ke raaste me mile hue hain.

### Brute force

Har joint ke liye uske aur `s` ke upar wale joints likho aur chadhai-utraai gino. Lambi lists baar baar banti hain, 10^4 joints ki line me karib 10^8 steps.

### Optimal

Har joint ka parent note karke dono taraf jodo. `s` ko minute 0 do aur un padosiyon par jao jinka minute abhi nahi hai. Parent ki taraf jaane par `u` jodo, child ki taraf 1. Tree me har joint tak ek hi raasta hai, to pehli baar pahunchna hi sahi time hai. Sabse bada lo.

## Code likho

Input padho, `lastDye` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dye-test-slow-climb-in-pipes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle pipes ginna aur aakhir me multiply karna. Kharcha step by step jodna padta hai.

**Tree me har node tak ek raasta hai, to ek hi walk me weights jod sakte ho.**
