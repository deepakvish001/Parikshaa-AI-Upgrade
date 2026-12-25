## Samasya

**Aise pul chuno jo island share na karein aur kul bachat sabse badi ho.**

```text
Input   Output
5       11
1 2 5
2 3 8
3 4 6
4 5 2
```

Savings 5, 8, 6, 2 wali chain me best jodi 5 aur 6 hai, yaani 11.

## Samasya samjho

- Har island marammat wale zyada se zyada ek pul ka sira ho sakta hai.
- Islands ek tree banate hain, koi loop nahi.
- Kuch na chunna allowed hai, par savings positive hain.

> **Note:** Bachche wala pul chunte hi island aur wo bachcha dono busy ho jaate hain.

## Hal tak pahuncho

### Example 1: ek island aur teen padosi

Island 1, islands 2, 3, 4 se juda hai, savings 2, 7, 4. Har do pul island 1 share karte hain, to sirf 7 wala pul lo.

**Kyun ye example?** Isse wo niyam dikhta hai jo saare bachcha pul jodne se rokta hai.

### Brute force

Pulon ka har set try karke islands check karo. 2^39999 sets hain.

### Optimal

Tree ko island 1 se latkao. `free` ko `u` ke neeche wale hisse ka best maano jab `u` use na ho. Ye bachchon ke best ka jod hai. `u` ek bachcha pul `v` bhi le sakta hai, jisse `best[v]` ki jagah `free[v] + s` aata hai. Sabse bada positive fayda lo. Islands ko ulte chalne ke kram me dekho, to gehri recursion nahi chahiye.

## Code likho

Input padho, `bestRepairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:island-bridge-repairs-no-share-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse bada pul pehle chunna. Wo do behtar pulon ko rok sakta hai.

**Tree par har node se poochho ki wo pehle se use ho chuka hai ya nahi.**
