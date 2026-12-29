## Samasya

**Kharab hafte ke letters records mein laao, bina wo mitaaye jo uske baad hua.**

```text
Input
1
{"letters": [{"id": "d1", "truck": "PB-10", "n": 5, "kind": "target", "value": -4, "tries": 1}, {"id": "d2", "truck": "PB-10", "n": 8, "kind": "opened", "value": 3, "tries": 1}, {"id": "d3", "truck": "HR-26", "n": 2, "kind": "target", "value": 4, "tries": 1}], "newest": {"PB-10": 7}, "fails": []}

Output
{"calls": {"HR-26": ["d3"], "PB-10": ["d2"]}, "left": [], "record": {"HR-26": {"opened": 0, "target": 4}, "PB-10": {"opened": 3, "target": null}}}
```

Letter 5 alag pada tha tab tak PB-10 ko target number 7 mil gaya. Ab 5 likhna peeche jaana hota, isliye wo chhod diya jaata hai. Letter 8 ki openings kabhi gini hi nahi gayi thi, isliye wo ginti hain.

## Samasya samjho

- Target ek state hai: sirf sabse naya sach hai. Opening ek event hai: har ek sach mein hua.
- Dead letter list ka kram fail hone ka kram hai, hone ka nahi.
- Letter phir fail ho to us truck ke baad wale letters us par tike ho sakte hain. Wo rukte hain; baaki trucks chalte rehte hain.

> **Note:** Customer ke liye replay se pehle ek baar bina likhe chalao aur unhe list dikhao: itne lagenge, itne purane hain. Ajeeb wala unhe paneer se pehle dikh jaayega.

## Hal tak pahuncho

### Example 1: almaari ke peeche mili chitthiyan

Ek ghar ki do parchiyan milti hain: "hum 3 tareekh ko aa rahe hain" aur "2 litre doodh laana". Tab se "hum 9 tareekh ko aa rahe hain" aa chuka hai. Pehli purani hai, phenk do. Doodh kabhi aaya hi nahi, wo abhi bhi ginta hai.

**Kyun ye example?** Dono parchiyan ek jitni purani hain, phir bhi unke saath alag vyavhaar chahiye.

### Brute force

Jo trucks ruke nahi hain unme sabse chhota number dhoondho, faisla karo, kaat do, aur phir dhoondho. Sahi hai, par har letter ke liye poori list dekhni padti hai.

### Optimal

`n` se ek baar sort karo aur ek baar chalo. Ek set mein wo trucks hain jinme koi letter fail hua; unke baad wale letters seedhe result mein jaate hain. Target ko usi pal ke `desk.newest` se milao, kyunki abhi abhi laga hua letter use badal chuka ho sakta hai.

## Code likho

Input padho, `replay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: List ke kram mein "replay all" dabana. Purani state nayi par jeet jaati hai, aur maal kharab hone tak kisi ko dikhta nahi.

**Events sab replay karo, par state sirf sabse nayi, aur hamesha har truck ke apne kram mein.**
