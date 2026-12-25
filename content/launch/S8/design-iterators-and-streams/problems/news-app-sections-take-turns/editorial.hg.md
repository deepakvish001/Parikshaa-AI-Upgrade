## Samasya

**k section lists ko ek feed me milao, har baari ek story, aur section ko mute karne do.**

```text
Input        Output
3 6          11
3 11 12 13   31
0            12
2 31 32      1
next         32
next         -1
next
mute 1
next
next
```

Section 2 khali hai, isliye baari 1, 3, 1 ko milti hai. Mute ke baad sirf section 3 bachta hai, to wo 32 dikhata hai, phir kuch nahi.

## Samasya samjho

- Khali sections ki baari chali jaati hai.
- Muted section hamesha ke liye chhoot jaata hai, aur `mute` uski baaki stories batata hai.
- `-1` matlab feed khatam.

> **Note:** Har section yaad rakhta hai ki kahan tak padha gaya; list se kuch hataya nahi jaata.

## Hal tak pahuncho

### Example 1: alag lambai wale do sections

Sections me 4 aur 7, 8, 9 hain. Feed 4, phir 7 dikhata hai. Section 1 khatam hua to line se nikal jaata hai, aur feed 8 aur 9 dikhata hai.

**Kyun ye example?** Jo list jaldi khatam ho, wahin seedha do-taraf wala switch galat hota hai.

### Brute force

Turn pointer rakho aur sections par chalo jab tak story na mile. 50000 sections me sirf aakhri bhara ho to har call poori line chalti hai.

### Optimal

Jin sections me stories bachi hain unki queue, baari ke order me rakho. `next` ek nikalta hai, story padhta hai, aur bachi ho to wapas daalta hai. `mute` sirf flag lagata hai aur bachi ginti batata hai; flag wala section aage aane par ek hi baar phenka jaata hai.

## Code likho

Ek `HomeFeed` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:news-app-sections-take-turns-run]]

Time complexity O(1) amortized per operation hai aur extra space O(k + total) hai.

Aam galti: muted section ko queue ke beech se hatana, jo har baar poori queue chalta hai.

**Sabhi sources nahi, sirf jinme kuch bacha hai unki queue rakho.**
