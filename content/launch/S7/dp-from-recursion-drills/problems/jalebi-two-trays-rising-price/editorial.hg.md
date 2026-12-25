## Samasya

**Do trays se bechne ka aisa kram chuno ki sale number guna base price ka jod sabse bada ho.**

```text
Input   Output
2 2     23
4 1
3 2
```

Kram 3, 2, 4, 1 mehenge dabbe 4 ko teesri sale tak rokta hai aur 23 kamata hai.

## Samasya samjho

- Tray ka sirf aage wala dabba bik sakta hai.
- Ek tray ke andar ka kram kabhi nahi badalta.
- Sale number dono trays ka milakar ginta hai.

> **Note:** State: har tray se kitne dabbe bik chuke. Transition: aakhri sale pehli tray se thi ya doosri se. Base case: kuch nahi bika, 0.

## Hal tak pahuncho

### Example 1: sasta dabba jiske peeche mehenga chhupa hai

Pehli tray 1, 9 aur doosri 5 lo. Kram 5, 1, 9 se 5 + 2 + 27 = 34. Kram 1, 5, 9 se 38, aur 1, 9, 5 se 34. Best 38 hai.

**Kyun ye example?** Yahan chhota aage wala dabba pehle lena chal jaata hai, par hamesha nahi chalta, isliye saare kram compare karne padte hain.

### Brute force

Har sale par dono choices ke saath recursion karo. Har tray me 1000 dabbe hon to kramon ki ginti me sainkdon digits hote hain.

### Optimal

i aur j dabbe lene ke baad agla sale number i + j + 1 tay hai, to pichhla itihaas maayne nahi rakhta. Bas karib das lakh states bachti hain. Unhe row by row bharo. Cell upar wale aur baayen wale cell ko padhta hai, to m + 1 lambi ek row kaafi hai.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jalebi-two-trays-rising-price-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: greedy rule par bharosa karna, jaise sasta aage wala pehle. Beech wale daam ke peeche chhupa mehenga dabba ise tod deta hai.

**Do lines, do index: samay unka jod hai.**
