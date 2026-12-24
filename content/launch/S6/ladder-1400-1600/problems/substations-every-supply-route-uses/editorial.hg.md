## Samasya

**Wo substations batao jinse plant se hospital ka har route guzarta hai.**

```text
Input   Output
5 5     1 4
1 2
1 3
2 4
3 4
4 5
```

1 se 4 ke do raaste hain, ek 2 se aur ek 3 se, aur 4 se 5 ek hi line. Sirf 4 dono par hai.

## Samasya samjho

- Route lines par sirf unki direction me chalta hai.
- Hospital se door le jaane wali lines nahi ginti.
- Plant aur hospital list me kabhi nahi aate.

> **Note:** Saare critical substations ek hi route par hote hain, to unka kram har route par same hai.

## Hal tak pahuncho

### Example 1: ek shortcut jo koodta hai

Lines 1 se 2, 2 se 3, 3 se 4 aur 1 se 3 lo. Kram 1, 2, 3, 4 hai. 1 wali line 2 ke upar se koodti hai, to 2 critical nahi. 3 ke upar se kuch nahi koodta, to 3 critical hai. Jawab 1 substation, number 3.

**Kyun ye example?** Substation ko chhodne wali ek line uske fail hone par hospital bacha leti hai.

### Brute force

Har substation hatao aur plant se dobara search karo. 60000 substations par ye karib 3.6 billion steps hain.

### Optimal

Pehle sirf wo substations rakho jo 1 se pahunchte hain aur n tak ja sakte hain. Unhe topological kram me rakho, to har line left se right jaati hai. List ka har substation kisi route par hai. Position `i` wale ko route tabhi chhod sakta hai jab koi line `i` se pehle shuru ho kar baad me khatam ho. To left se right chalte hue ab tak ki lines ka sabse door sira rakho. Wo `i` se aage na ho to koi line `i` ke upar se nahi koodti, wo critical hai.

## Code likho

Input padho, `mustPass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:substations-every-supply-route-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: dead ends hatana bhool jana. Kahin na jaane wala substation kram me baitha rehta hai aur aisa lagta hai ki koi line use paar karti hai.

**Node tab compulsory hai jab kram me uski jagah ke upar se koi edge na guzre.**
