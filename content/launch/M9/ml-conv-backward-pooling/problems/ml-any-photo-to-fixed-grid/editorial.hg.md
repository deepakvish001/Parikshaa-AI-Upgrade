## Samasya

**Kisi bhi size ki photo ka average boxes ke fixed grid par lo, aur har box ka number uske pixels ko barabar share mein wapas bhejo.**

```text
Input       Output
1           2.000000 4.000000
1 3 4 2 2   5.000000 5.000000
1 3 5 7     1.000000 1.000000 2.000000 2.000000
2 2 0 4     4.000000 4.000000 1.000000 1.000000
6 10 8 8    3.000000 3.000000 -1.000000 -1.000000
4 8
12 -4
```

Teen rows do box rows mein katti hain: rows 0 se 1 aur rows 1 se 2. Beech ki row dono mein hai aur do share jodti hai.

## Samasya samjho

- Box ki shuruaat neeche round hoti hai aur uska ant upar.
- `out` ka shape hamesha grid jaisa hai, photo ka size kuch bhi ho.
- Boxes ke size alag ho sakte hain, isliye divisor bhi alag hain.

> **Note:** 1 by 1 ke grid ko global average pooling kehte hain: har channel ek number ban jaata hai, aur har pixel ko barabar share milta hai.

## Hal tak pahuncho

### Example 1: do boxes mein paanch pixels

Patti 1, 2, 3, 4, 10 hai. Box 0 mein jagah 0 se 2 hain aur box 1 mein jagah 2 se 4. Averages 2 aur 17 / 3 hain. g = 3 aur 6 ho to share 1 aur 2 hain, isliye pixels ko 1, 1, 3, 2, 2 milta hai.

**Kyun ye example?** Beech ka pixel shared hai, jabki dono boxes ka size barabar hai.

### Brute force

Boxes aur unke pixels par loop chalao, aage aur peeche. Ye sahi hai, par har box aur channel ke liye wahi row aur column ranges dohrata hai.

### Optimal

Box ek row range aur ek column range ka mel hai, isliye uska average pehle rows ka aur phir columns ka average hai. Row weights ko `a` rows aur `H` columns ke table mein rakho, har row ka sum 1, aur column weights ko doosre table mein. Aage jaate waqt photo dono tables se multiply hoti hai. Wapasi mein `g` unhi ulte tables se multiply hota hai, aur shared pixels apne aap jud jaate hain.

## Code likho

Input padho, `pool_to_grid` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C · a · H · (W + b)) hai aur extra space O(a · H + b · W + C · H · W) hai.

Aam galti: Box ke ant ko neeche round karna. Tab boxes overlap nahi karte, aur photo se bade grid mein khaali boxes ban jaate hain.

**Jo layer ek matrix product hai, uski wapasi usi matrix ko ulta karke hoti hai.**
