## Samasya

**Tray ko 1 2 3 upar aur 4 5 0 neeche banane ki kam se kam slides batao, ya bolo ki namumkin hai.**

```text
Input   Output
1 2 3   1
4 0 5
```

Khaali khaana 4 aur 5 ke beech hai. 5 ko left khiskane se 5 beech me aur khaali khaana end me aa jaata hai.

## Samasya samjho

- State poori tray hai, ek coupon nahi.
- Slide 0 ko usse sate hue slot se swap karta hai.
- Ek row ka aakhri slot aur agli row ka pehla slot aapas me nahi chhoote.

> **Note:** Chhe khaano ko in values se bharne ke sirf 720 tareeke hain, isliye sabko dekhna sasta hai.

## Hal tak pahuncho

### Example 1: aisa order jo theek nahi ho sakta

Tray 1 2 3 upar aur 5 4 0 neeche lo. Sirf do coupon adle badle hain. Har slide tray ko ek pakke pattern me badalti hai jisme ye adla badli bani rehti hai, to search apne 360 trays dekh leti hai aur target kabhi nahi milta. Jawab -1 hai.

**Kyun ye example?** Search ko na bolna bhi aana chahiye, aur wo tab hota hai jab queue khaali ho jaaye.

### Brute force

Saari 720 trays banao aur target se har doori tab tak sudhaaro jab tak kuch na badle. Ye sahi hai, par poori list kai baar ghoomti hai aur zyadatar baar bahut kam badalta hai.

### Optimal

Har tray ko node aur har slide ko edge samjho. Tray ko 6 digits ki string likho, taaki set me rakh sako. Start se breadth-first search chalao: 0 dhoondo, use har sate hue slot se swap karo, aur nayi trays queue me daalo. Target pehli baar nikle to uski depth jawab hai. Queue khaali ho jaaye to -1 print karo. Interviewer aage parity test maang sakta hai jo -1 jaldi pakde, ya bada board, jahan heuristic search lagti hai.

## Code likho

Input padho, `fewestSlides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-tray-six-tiles-sl-run]]

Time complexity O(720 · 6) hai aur extra space O(720) hai.

Aam galti: 0 ko string me usse theek pehle ya baad wale slot se swap karna, row ke end ke paar bhi.

**Puzzle ek graph hai: poori position node hai aur move edge.**
