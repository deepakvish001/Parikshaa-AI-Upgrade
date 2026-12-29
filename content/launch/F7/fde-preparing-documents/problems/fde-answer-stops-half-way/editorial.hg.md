## Samasya

**Manual ko aise parts mein kaato jo jahan bhi ho sake poore sections hon.**

```text
Input
1
{"lines": [[1, "TR-20"], [2, "Seal"], [0, "Switch off and close both valves."], [0, "Pull the ring out."], [2, "Oil"], [0, "Fill to the red line."]], "size": 10}

Output
[{"head": "Seal", "lines": ["Switch off and close both valves.", "Pull the ring out."]}, {"head": "Oil", "lines": ["Fill to the red line."]}]
```

TR-20 15 words ke saath bahut bada hai, isliye uske do sections parts bante hain. "Seal" mein theek 10 words hain aur wo poora rehta hai.

## Samasya samjho

- Size ek limit hai, lakshya nahi. 5 words ka part jo poora section hai, achha part hai.
- Heading aur uski chhoti headings saath rehti hain jab wo aa jaayein.
- Kuch nahi khota: pehli chhoti heading se pehle ke paragraphs ke bhi parts hain.

> **Note:** Asal mein har part ke aage heading path bhi lagate hain. Tab chhota part bhi batata hai ki wo kis baare mein hai.

## Hal tak pahuncho

### Example 1: "Seal" jisme 3 words ka intro aur 4 aur 2 words ke do sections hain, size 6

9 words 6 se zyada hain, isliye "Seal" khulta hai. Intro 3 words ka ek part hai. Phir 4 wala section aur 2 wala section, har ek apna alag part. 2 words ko 4 ke saath nahi jodte, chahe wo aa jaate.

**Kyun ye example?** Aakhri do ko jodne se ek part mein do baatein mil jaati, aur customer ki shikayat yahi hai.

### Brute force

Sections ka ped banao, har ek ke words gino aur us par chalo. Yahi baat do kadam mein hai, zyada memory ke saath.

### Optimal

List ki do jagahon ke beech ke section ke liye ek function likho. Uske words gino. Chhota ho: ek part. Warna uske apne paragraphs parts mein daalo, khule part mein bachi jagah ka number rakh kar, lambe paragraph ke baad jagah 0 karo, aur andar ke har section ke liye function ko bulao.

## Code likho

Input padho, `cut_manual` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * n) for n words and depth d hai aur extra space O(n) hai.

Aam galti: Section ko sirf barabar level ki heading par khatam karna. Jab level 2 ke section ke baad level 1 ka "Test run" aata hai, to wo nigal liya jaata hai.

**Pehle likhne wale ki seemaayein maano, aur words sirf wahan gino jahan usne koi seema nahi di.**
