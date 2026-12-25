## Samasya

**Hostel ke aaram wale niyam ke saath har act ke shuru hone ka minute batao.**

```text
Input   Output
5 2     0 3 1 2 5
0 1
0 1
1 2
1 3
5 2
```

Hostel 1 ko minute 0 ke baad aaram karna hai, to doosre hostels ke do baad wale acts act 2 se pehle jaate hain. Act 5 tab sign up karta hai jab baaki sab ho chuke hain.

## Samasya samjho

- Aaram ka niyam hostel par hai, to ek hostel ke acts apne sheet wale kram me hi rehte hain.
- Allowed acts me faisla sheet karti hai, ye nahi ki kisne kitna intezaar kiya.
- Minutes lagbhag 5 guna 10 ki power 13 tak ja sakte hain, to 64-bit numbers lo.

> **Note:** Har hostel ka sirf aage wala act hi agla ho sakta hai. Isi se choice chhoti ho jaati hai.

## Hal tak pahuncho

### Example 1: stage par ek gap

k barabar 3 lo aur acts (0, A), (0, A), (2, B). Act 1 minute 0 par hota hai. Minute 1 par koi allowed nahi, to sign-up wale minute 2 par jump. Act 3 tab hota hai. Minute 3 par minute 4 par jump, jab hostel A free hai, aur act 2 hota hai.

**Kyun ye example?** Khaali stage do alag events se bhar sakta hai, aur jo pehle ho wahi gina jaata hai.

### Brute force

Har kadam par sheet me pehla allowed act dhoondho. Ek hostel aur 50000 acts par ye lagbhag ek billion steps hain.

### Optimal

Har hostel ke acts ki queue rakho. Min-heap me allowed hostels unke aage wale act se. Perform ke baad hostel ek seedhi queue me apne free hone ke minute ke saath jaata hai; sabka aaram barabar hai, to ye queue sorted rehti hai. Chunne se pehle naye sign-ups jodo aur aaram poora karne walon ko jagao. Heap khaali ho to dono agle events me se pehle wale par jump karo.

## Code likho

Input padho, `stageTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-open-mic-hostel-rest-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aaram kar chuke hostel ko ek seedhi line ke peeche lagana. Uske paas sheet par baakiyon se upar wala act ho sakta hai.

**Simulation me ghadi ko event se event par le jao, minute-minute nahi.**
