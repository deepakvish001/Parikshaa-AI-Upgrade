## Samasya

**Switches gates ko palatte hain: S se E tak sabse kam steps batao, ya -1.**

```text
Input   Output
1 5     5
aSA.E
```

Guard pehle left switch a par jata hai, to gate A khulta hai. Phir right ke chaar steps me start, gate, floor aur exit aata hai.

## Samasya samjho

- Switch par har entry uske gates palatti hai, doosri entry bhi.
- Gate me kadam rakhte waqt dekha jata hai ki wo abhi khula hai ya nahi.
- Jawab steps ginta hai, cells nahi.

> **Note:** Switch gates ko dobara band bhi karte hain, isliye unhe keys ki tarah jama nahi kar sakte. Do baar chadhne se asar khatam.

## Hal tak pahuncho

### Example 1: side room me switch

Row `S a . A E` lo. Right me a par kadam rakhne se A khulta hai. Do aur steps se gate aur ek aur se exit: kul 4 steps.

**Kyun ye example?** Raaste me ek switch ek baar use hota hai, sabse aasaan case, do baar palatne se pehle.

### Brute force

Har state ki distance rakho aur sab par tab tak ghumo jab tak kuch na sudhre. Sahi hai, par lambe ghumavdaar mall me 160000 states par hazaron passes lagte hain.

### Optimal

State yaani cell aur khule gates ka 4-bit mask. Har state se chaar padosi dekho. Wall aur 0 bit wale gate chhodo. Padosi switch ho to uska bit XOR karo. Har move 1 ka hai, to BFS har state tak sabse chhote raaste se pehle pahunchta hai.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toggle-switches-and-shutter-ga-run]]

Time complexity O(R · C · 16) hai aur extra space O(R · C · 16) hai.

Aam galti: switch ke liye OR lagana, ya mask ke bina cell ko visited maanna. Jahan wapas aana padta hai wahan dono galat jawab dete hain.

**Jo bhi cheez tumhare options badalti hai, use state me daalo.**
