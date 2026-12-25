Ek mithai ki dukaan patle poster par lamba notice print karti hai. Har line theek `width` characters chaudi honi chahiye. Printer space ko dot `.` dikhata hai, isliye dots use karo.

Words ko kram se lo. Har line me **jitne words aa sakein utne** rakho, padosi words ke beech kam se kam ek dot. Phir:

- Aakhri line ko chhodkar har line me dots aise baanto ki words ke beech ke gaps jitne ho sake barabar hon. Barabar na ho sakein to **left wale gaps ko ek zyada** milta hai.
- Ek word wali line me saare dots word ke baad aate hain.
- **Aakhri line** me words ke beech ek-ek dot, aur bache hue dots ant me.

**Poster ki lines return karo.** Function `justify(words, width)` likho.
