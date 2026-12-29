## Samasya

**Dheeli copy maano, jhoothi ko mana karo, aur dikhao ki shabd kahan hain.**

```text
Input
1
{"source": "Late students pay a fine of Rs 500 at the counter.", "quote": "a fine of Rs 500", "least": 3}

Output
{"place": [18, 34], "shown": "a fine of Rs 500"}
```

`a fine of Rs 500` source mein word ba word hai, jagah 18 se 34 tak.

## Samasya samjho

- `place` page ke peele nishaan ke liye hai, isliye source ke asli text mein gina jaata hai.
- `least` tumhe "the student" jaise quotes se bachata hai, jo har jagah mil jaate hain.
- Dots imaandari se batate hain ki kuch chhoota hai, par kram wahi rehna chahiye.

> **Note:** Sachcha quote bhi galat rule ka ho sakta hai. Ye check sirf gadhe hue shabd rokta hai.

## Hal tak pahuncho

### Example 1: hall ticket ka ek rule

Source hai "Show the ticket. The ticket is free." aur quote "the ticket is". Word 2 par "the ticket The" hai, barabar nahi. Word 4 par "The ticket is" hai: mil gaya.

**Kyun ye example?** Adhoori shuruaat har asli text mein hoti hai, isliye khoj ek word aage se jaari rehni chahiye.

### Brute force

Source ke words ko beech mein bar laga kar jodo aur jude hue part ko dhoondho, dono siron par bar ke saath. Bars `50` ko `500` se alag rakhte hain. Bars ginne se word aur uski jagah milti hai.

### Optimal

Words ki ek list banao, asli text mein unki jagah ke saath. Har part ke liye aage badho jab tak agle words barabar na hon, phir unke aage se chalo. Pehla word start deta hai aur aakhri word end.

## Code likho

Input padho, `find_quote` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · q) per case, close to O(s) in real texts hai aur extra space O(s) hai.

Aam galti: Source se line breaks hata kar us copy mein jagah ginna. Jawab sahi hai, par peela nishaan har line ke saath aur khisakta hai.

**Milane ke liye saaf karo, par jagah original mein batao.**
