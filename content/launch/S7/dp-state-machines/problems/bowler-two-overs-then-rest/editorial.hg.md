## Samasya

**Jab star lagataar teen over nahi dal sakta, tab sabse bada total nikalo.**

```text
Input     Output
4         13
4 6 5 3
```

Pehle teeno over star ko nahi de sakte. Over 1, 2 aur 4 lene par 4 + 6 + 3 = 13.

## Samasya samjho

- `value[i]` tabhi milta hai jab star over `i` dale.
- Zyada se zyada do chune hue over padosi ho sakte hain.
- Rest hamesha allowed hai aur 0 deta hai.

> **Note:** Beete hue over sirf abhi ke spell ki lambai ke zariye matter karte hain, jo 0, 1 ya 2 hai.

## Hal tak pahuncho

### Example 1: beech me kamzor over

Values 9, 1, 9 lo. Teeno ek saath mana hain, kyunki wo lagataar teen hain. Over 1 aur 3 se 18 milta hai, jabki over 1 aur 2 se sirf 10.

**Kyun ye example?** Isse dikhta hai ki shuru se sabse lamba spell hamesha best nahi hota.

### Brute force

Overs ka har set aazmao aur teen lagataar wale hatao. Ye 2 ki power n sets hain, 100000 over ke liye namumkin.

### Optimal

`rest`, `one` aur `two` rakho: best total jab abhi ke spell ki lambai 0, 1 ya 2 ho. Over `i` ke baad `rest` teeno ka best hai, `one` purana `rest` aur `value[i]` ka jod, aur `two` purana `one` aur `value[i]` ka jod. `two` se bowling ka koi raasta nahi.

## Code likho

Input padho, `bestSpell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bowler-two-overs-then-rest-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `two` ko `two` se bhi badhne dena, jisse kisi bhi lambai ka spell allowed ho jaata hai.

**Jab run par limit ho, to run ki lambai hi state hai.**
