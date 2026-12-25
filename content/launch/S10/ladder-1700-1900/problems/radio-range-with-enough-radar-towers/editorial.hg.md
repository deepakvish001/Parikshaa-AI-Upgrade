## Samasya

**Har sawaal ke liye wo sabse chhoti radio range batao jisme u aur v ek group me k radar towers ke saath hon.**

```text
Input     Output
4 3 4     5
1 0 1 1   8
1 2 5     8
2 3 8     5
3 4 2
1 2 1
1 2 2
1 3 3
2 2 1
```

Range 5 par towers 1 aur 2 saath hain aur unme 1 radar hai. Range 8 par sab ek group hain aur 3 radars hain.

## Samasya samjho

- Badi range koi link nahi hataati.
- Group me dono towers aur kam se kam `k` radars chahiye.
- `u = v` ho aur wahi tower kaafi ho to range 0 chal jaati hai.

> **Note:** Har sawaal ke liye alag search slow hai, par groups ke judne ka tareeka sab sawaalon ke liye same hai.

## Hal tak pahuncho

### Example 1: towers ki ek line

Towers 1, 2, 3, 4 jinme 1 aur 4 par radar hai, line me links ki lambai 3, 7 aur 2. Sawaal: towers 1 aur 2, 2 radars. Wo range 3 par 1 radar ke saath milte hain. Range 7 par group 3 aur 4 bhi le leta hai, to jawab 7 hai.

**Kyun ye example?** Isse dikhta hai ki milna aur kaafi radars hona do alag pal hain.

### Brute force

Har sawaal ke liye ranges ek ek karke try karo aur search karo. 20000 sawaal aur 30000 links par ye bahut slow hai.

### Optimal

Links chhote se bade jodo. Jab do groups judein to chhote ko bade ke neeche lagao aur length yaad rakho, aur bade me ek entry (length, radar count) jodo. Forest ki height lagbhag log n hoti hai. Sawaal ke liye `u` aur `v` se chadho, hamesha us side se jo pehle juda tha, aur sabse badi length rakho. Phir is group ki history me `k` radars dhoondo; na mile to parent par jaakar dohrao.

## Code likho

Input padho, `smallestRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-range-with-enough-radar-run]]

Time complexity O((m + q) log m) hai aur extra space O(n + m) hai.

Aam galti: pehli range par ruk jaana jahan u aur v milte hain.

**Joins ki history rakho, to threshold wale sawaal chhoti chadhai ban jaate hain.**
