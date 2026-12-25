## Samasya

**Ek hi block dohrane wala signal points per letter sabse zyada kitne kama sakta hai, batao.**

```text
Input   Output
2 2     5 3
aab 7
b -2
```

`aab` dohrane par har 3 letters me ek `aab` aur ek `b` aata hai, to 5/3 milta hai.

## Samasya samjho

- Match block ki ek copy me shuru hokar agli me khatam ho sakta hai.
- Sirf average matter karta hai, to signal ki shuruaat nahi ginti.
- Jawab negative ho sakta hai aur exact fraction me print hota hai.

> **Note:** State me aane par un saare patterns ke score milte hain jo uske suffix hain.

## Hal tak pahuncho

### Example 1: ek inaam jiske saath jurmana bhi hai

Letters `a`, `b`, pattern `ab` 10 ka aur `b` -4 ka. Block `ab` 2 letters me 6 kamata hai, yaani 3. Block `aab` 3 letters me 6 kamata hai, sirf 2. Block `b` -4 kamata hai.

**Kyun ye example?** Sabse accha block inaam ko uske jurmane aur apni length ke saath balance karta hai.

### Brute force

States ki ginti tak har block try karo. Do letters par hi ye 2 ki power 500 blocks hain.

### Optimal

Naye letter ke points sirf uske baad wali automaton state par depend karte hain. To har letter states ke beech ek edge hai, jiska weight pahunchi state ke points hain, aur dohraya block is graph ki ek cycle me set ho jaata hai. Cycle ka sabse bada mean weight chahiye. Karp ka tareeka: `D[i][v]` theek i edges ki aisi walk ka best total hai jo v par khatam ho aur kahin se bhi shuru ho, aur S states ki ginti. Jawab har v ke liye i par `(D[S][v] - D[i][v]) / (S - i)` ka minimum, aur phir v par maximum hai. Fractions cross multiplication se compare karo aur aakhir me reduce karo.

## Code likho

Input padho, `bestAverage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:endless-beep-loop-best-average-run]]

Time complexity O(k · S²), S ≤ 501 states hai aur extra space O(S²) hai.

Aam galti: ek lambi walk lekar uski length se bhaag dena. Walk ka pehla hissa average bigaad deta hai, to fraction exact nahi hota.

**Block ko hamesha dohrana matlab best mean cycle dhoondna.**
