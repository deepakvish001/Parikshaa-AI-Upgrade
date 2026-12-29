## Samasya

**Queue ko aise khaali karo ki koi ek message sabko na roke, aur koi achha message na khoye.**

```text
Input
1
{"max_tries": 3, "messages": [{"id": "m1", "truck": "GA-03", "temp": -18}, {"id": "m2", "truck": "KL-08", "temp": "-1x8"}, {"id": "m3", "truck": "GA-03", "temp": -17}, {"id": "m4", "truck": "KL-08", "temp": -15}], "plays": {"m2": ["Unreadable"], "m4": ["Busy", "ok"]}}

Output
{"calls": 5, "dead": [{"message": {"id": "m2", "temp": "-1x8", "truck": "KL-08"}, "reason": "Unreadable", "tries": 1}], "done": ["m1", "m3", "m4"], "left": []}
```

Sample 1 mein m2 ek call ke baad alag rakha jaata hai, apne text, tries aur reason ke saath. m3 aur m4 uski wajah se nahi rukte.

## Samasya samjho

- `Unreadable` message ke baare mein hai, `Down` service ke baare mein. Pehla alag jaata hai, doosra kaam rok deta hai.
- Dead letter mein message bina chhue rehta hai, taaki sudhaar ke baad use phir se bheja ja sake.
- `tries` mein sirf isi message ke tries ginte hain.

> **Note:** Dead letters roz subah dekho, aur unki ginti achanak badhe to alarm bhejo. Jis list ko koi nahi padhta, wo messages khone ka bas ek dheema tareeka hai.

## Hal tak pahuncho

### Example 1: post office ka counter, teen chitthiyan

Zyada se zyada 2 try. Chitthi 1 par pata nahi hai: alag. Chitthi 2: gali mein paani bhara hai, peeche. Chitthi 3 pahunch gayi. Chitthi 2 phir, abhi bhi paani, doosra try: alag, reason ke saath. Agar poori post van hi kharab hoti, to saari chitthiyan bas intezaar karti.

**Kyun ye example?** Isme har tarah ka ek message hai, aur aakhri vaakya dikhata hai ki service band hona alag baat kyun hai.

### Brute force

Rounds mein kaam karo: saare intezaar karte messages dekho, jo baad mein chal sakte hain unhe jama karo, aur phir unhe dekho. Kram wahi aata hai, kyunki queue ka peeche wala hissa hi agla round hai.

### Optimal

Ek loop kaafi hai. Baayein se lo, is `id` ke tries mein ek jodo, aur call karo. Chaar raaste hain: ho gaya, alag, wapas aage aur ruko, ya peeche. `max_tries` ke baad aakhri raasta bhi message ko alag rakhta hai, isliye loop khatam hota hi hai.

## Code likho

Input padho, `drain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per case, for c calls of handle hai aur extra space O(n) hai.

Aam galti: Sab ke liye ek hi `except Exception`. Map service das minute band ho to un minuton ke saare achhe messages dead letters mein pahunch jaate hain.

**Pehle poocho galti kiski hai, message ki ya service ki.**
