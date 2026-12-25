## Samasya

**Theek 10 digits wale numbers ko substitution se kaise chhupao aur spaces sikodo?**

```text
Input                     Output
2                         1 [call XXXXXXXX70 today]
call 9812345670   today   0 [fee id 123456789012]
fee id 123456789012
```

Line 1 ke number ke pehle aath digits aur do extra spaces hat jaate hain. Line 2 mein 12 digits saath hain, jo phone number nahi.

## Samasya samjho

- Run ko sirf paas wale digits lamba banate hain; letters se farak nahi padta.
- Aakhri 2 digits bache rehte hain.

> **Note:** ginti chhupaye gaye numbers ki hai, badle gaye spaces ki nahi.

## Hal tak pahuncho

### Example 1: text se chipka number

`id7001002003ok   now` lo. `id` ke baad wale das digits ke dono taraf digit nahi, to wo `XXXXXXXX03` ban jaate hain aur ginti 1 hai. Phir `now` se pehle ke teen spaces ek ban jaate hain. Result `idXXXXXXXX03ok now` hai.

**Kyun ye example?** letters number ko chhoote hain, jo word boundary ko dhokha dete hain.

### Brute force

Characters ko digits, spaces aur baaki ke runs mein baanto, phir 10 length wale digit run aur har space run ko dobara likho. Saaf hai par lamba.

### Optimal

`re.sub` har match dhoondh kar replacement likhta hai. Pattern aath digits leta hai, phir do ko capture karta hai. Lookbehind `(?<![0-9])` aur lookahead `(?![0-9])` padosiyon ko bina khaaye check karte hain. Replacement mein `\1` pakde hue digits wapas rakhta hai. `re.subn` naya text ginti ke saath deta hai. ` {2,}` wala doosra `sub` spaces sikodta hai.

## Code likho

Input padho, `tidy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length) hai.

Aam galti: lookarounds chhod dena, jisse 12 digit ka account number aadha chhup jaata hai.

**Sirf match ke andar ka nahi, uske bagal mein kya nahi ho sakta wo bhi batao.**
