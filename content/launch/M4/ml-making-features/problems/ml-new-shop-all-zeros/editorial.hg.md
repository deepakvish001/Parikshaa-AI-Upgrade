## Samasya

**Us program ko theek karo jo dukaan ki baaton ko steps mein badalta hai, taaki nayi dukaanein purani ki tarah hi naapi jaayein.**

```text
Input   Output
1       -1.000000 -1.000000
4 1 2   1.000000 1.000000
10 2    -1.000000 -1.000000
20 6    1.000000 1.000000
10 2    1.000000 -1.000000
20 6
20 2
```

Purane area ka mean 15 aur spread 5 hai. Naya area 20 ek spread upar hai, isliye 1. Do helpers mean 4 se ek spread neeche hain, isliye -1.

## Samasya samjho

- Old table ke har column ka mean 0 aur spread 1 nikalta hai.
- New table ka aksar nahi, aur ye sahi hai: nayi dukaanein sach mein badi ho sakti hain.
- Jo column old table mein kabhi nahi badla, wo sirf khisakta hai, khinchta nahi.

> **Note:** Asli kaam mein yahi bug achhi tarah chhupta hai. Agar bahut si nayi rows purani jaisi hon, to dono scale lagbhag barabar hote hain aur kisi ko pata nahi chalta.

## Hal tak pahuncho

### Example 1: ek column, ek nayi dukaan

Purani values 4, 8 aur 12 ka mean 8 hai. Dooriyon ke square 16, 0 aur 16 hain, unka mean 10.667 aur spread 3.266. 12 wali nayi dukaan ko 4 / 3.266 = 1.225 milta hai, wahi jo 12 wali purani dukaan ko. Toota program 0 deta hai.

**Kyun ye example?** Ek hi nayi dukaan is galti ko sabse bada bana deti hai.

### Brute force

Columns aur rows par loops, jinme mean aur spread purani values se aate hain, har step ke ek chakkar mein sahi jawab dete hain. 60,000 numbers ke liye ye theek hai, bas likhna lamba hai.

### Optimal

Toota loop har table se uska apna mean aur spread maangta hai. Isliye nayi dukaanein ek doosre se compare hui, un dukaanon se nahi jinhe model jaanta hai. Dono numbers old table se lo, rows ke saath saath, har column ka ek. 0 spread ki jagah 1 rakho. Phir dono tables ko numbers ki unhi do rows se ghatao aur divide karo.

## Code likho

Input padho, `scale_both` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((a + b) · d) hai aur extra space O((a + b) · d) hai.

Aam galti: Mean lene se pehle dono tables jod dena. Tab judwa dukaanein barabar aati hain, par old table ka mean 0 nahi rehta, aur model ne wo rows dekh li jo use nahi dekhni thi.

**Scale purani rows se seekho, nayi rows ke liye use sirf padho.**
