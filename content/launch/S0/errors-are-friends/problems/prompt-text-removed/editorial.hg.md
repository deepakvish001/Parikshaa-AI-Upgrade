## Samasya

**Nurse Kavita patient ki age type karti hai, aur slip par ek line dikhni chahiye, `Age: <a>`. Starter ka program chalta hai, par jawab ke upar `Enter your age:` bhi chhaap deta hai. Wo galti dhoondho aur theek karo.**

```text
Input:  34
Output: Age: 34
```

Starter ka program lagbhag sahi hai. Humara kaam naya program likhna nahi hai. Humara kaam wo ek galat line dhoondhna hai.

## Samasya samjho

Ye "bug theek karo" wala sawaal hai. Starter ek poora program hai. Ye compile hota hai aur chalta hai. Phir bhi isko Wrong Answer milta hai, aur Wrong Answer koi error message nahi deta. Isliye hume andaaza nahi, ek tareeka chahiye.

> **Note:** Wrong Answer ka matlab hai program theek chala aur galat cheez chhaap di. Galat cheez dekhne ka ek hi raasta hai: apna output expected output ke saath rakho aur milao.

**Input.** Ek whole number, age `a`. Ye 1 se 120 tak hai. Starter ne ise pehle hi `a` me padh liya hai. Wo hissa sahi hai, to use nahi chhedte.

**Output.** Bilkul ek line: shabd `Age`, ek colon, ek space, phir age. Uske pehle kuch nahi aur uske baad kuch nahi.

**Starter.** Ye C++ version hai. Baaki languages me bhi yahi lines hain.

```cpp
cout << "Enter your age:" << "\n";
cout << "Age: " << a << "\n";
```

Chalo tareeke ka pehla kadam karte hain: starter ko sample `34` par chalao aur milao.

| Line | Expected | Starter chhaapta hai |
|---|---|---|
| 1 | `Age: 34` | `Enter your age:` |
| 2 | (kuch nahi) | `Age: 34` |

Ab bug saaf hai. Starter 2 line chhaapta hai, aur judge ko 1 line chahiye. Jawab `Age: 34` maujood hai, par line 2 par hai. Judge line 1 padhta hai, `Enter your age:` dekhta hai, aur ruk jaata hai: Wrong Answer.

Kisi ne wo line likhi kyun? Keyboard wale counter par ek insaan screen ke saamne baitha hota hai, to prompt achha lagta hai. Judge insaan nahi hai. Wo prompt nahi padhta. Wo bas aapka output expected output se milata hai, line by line aur character by character.

## Hal tak pahuncho

Chalo kuch ages ke liye sahi output nikaalte hain, aur dekhte hain ki starter kya chhaapta.

**Udaharan 1:** `34` → `Age: 34`. Starter pehle `Enter your age:` aur phir `Age: 34` chhaapta hai.

Kyun ye example? Ye sample hai. Ye sabse pehle chalta hai, aur upar wali comparison table isi se bani.

**Udaharan 2:** `1` → `Age: 1`. Starter pehle wahi faltu line chhaapta hai.

Kyun ye example? Ye sabse chhoti age hai. Ye dikhata hai ki bug value par nirbhar nahi hai. Har ek test fail hota hai, bada ho ya chhota.

**Udaharan 3:** `120` → `Age: 120`.

Kyun ye example? Ye sabse badi age hai, 3 digits ki. Theek kiye program ko teeno 3 digits chhapne hain, aur `int` me 120 aaram se aata hai.

**Udaharan 4:** `7` → `Age: 7`.

Kyun ye example? Ye doosra sample hai. Fix ke baad hum har sample chalate hain, sirf pehla nahi.

**Observations.**

- Starter me `Age: <a>` wali line pehle se sahi hai. Sirf faltu line galat hai.
- Bug har test par hai. Ye achhi khabar hai: bug dekhne ke liye sample ka ek run kaafi hai.
- Prompt bhi output hai. Jo kuch `cout`, `System.out`, `printf`, `print` ya `console.log` me jaata hai, wo aapke jawab ka hissa hai.

Lesson wale debugging tareeke me 5 kadam hain:

1. Program ko sample par chalao.
2. Apna output expected output se line by line milao.
3. Pehli alag line dhoondho, aur wo code line dhoondho jo use chhaapti hai.
4. Ek cheez theek karo.
5. Dobara chalao aur dobara milao.

### Brute force

Brute force tareeka hai starter ko phenk kar program shuru se dobara likhna. Input line padho, phir label aur age chhapo.

```text
text ← the input line
PRINT "Age: " + text
```

Ye chalta hai, aur 2 line ke program ke liye jaldi bhi hai. Par isse bug ke baare me kuch nahi seekhte. Bade program me aap 1 line theek karne ke liye 50 lines dobara likhoge, aur type karte waqt naye bug bhi daal sakte ho. Dobara likhna dheema aur risky raasta hai.

### Optimal

Optimal tareeka targeted fix hai. Comparison table ne bata diya ki kaunsi output line faltu hai. Sirf ek code line `Enter your age:` chhaapti hai. Wo ek line delete karo aur baaki sab rakho.

```text
READ a                (already done by the starter)
PRINT "Age: " + a     (the starter's second print, unchanged)
```

Phir sample dobara chalao. Ab output 1 line hai, `Age: 34`, bilkul expected output jaisa.

**Ek galat raasta.** Kuch learners sochte hain ki problem line break ki hai. Wo prompt rakhte hain par use usi line par chhaapte hain, jaise `print("Enter your age:", end=" ")`. Ab output `Enter your age: Age: 34` hai. Ye 1 line hai, par abhi bhi `Age: 34` nahi hai. Judge phir Wrong Answer kehta hai. **Seekh: bug khud prompt hai, wo kahan baitha hai ye nahi.**

**Ek aur galat raasta.** Jaldi me learner galat line delete kar deta hai: `Age: ` wali. Ab program sirf `Enter your age:` chhaapta hai. Isiliye kadam 5 zaroori hai. Har fix ke baad sample chalao, aur ye galti kuch seconds me pakad lo.

## Code likho

Theek kiya program starter me se ek line kam hai. Submit se pehle ye check karo:

- Kya maine prompt wali line poori delete ki?
- Kya `Age: <a>` wali line abhi bhi hai, colon aur ek space ke saath?
- Kya maine pehla sample aur phir doosra sample dobara chalaya?
- Kya mera program bilkul 1 line chhaapta hai?

[[code-tabs]]

> **Note:** Agar haath se test karte waqt aapko sach me prompt chahiye, to use error stream me chhapo: C++ me `cerr` ya Java me `System.err`. Judge us stream ko nahi milata. Is sawaal ke liye sabse saaf fix line delete karna hai.

## Jaancho aur seekho

Chalo theek kiye code ka sample `34` par dry run karte hain.

[[visual:age-slip-dry-run]]

| Kadam | a | line | chhapa |
|---|---|---|---|
| read | 34 | – | – |
| build | 34 | `Age: 34` | – |
| print | 34 | `Age: 34` | `Age: 34` |

**Time complexity (samay) kya hai?** O(1). Hum ek number padhte hain aur ek chhoti line chhaapte hain. Kaam input ke saath nahi badhta.

**Space complexity kya hai?** O(1). Hum ek number aur ek chhoti line rakhte hain.

**Dilchasp observations.**

- Fix ek deletion tha. Bahut se bug code hata kar theek hote hain, jod kar nahi.
- Comparison table ne bug code ko dhyaan se padhne se pehle hi pakad liya.
- Jo program keyboard par baithe insaan ke liye sahi hai, wo judge ke liye galat ho sakta hai.

**Aam galtiyan.**

- Prompt rakhna par use usi line par le aana.
- Prompt wali line ki jagah jawab wali line delete karna.
- Theek karte waqt label badal dena, jaise `age: 34` ya `Age:34`.
- Fix ke baad sample dobara na chalana.

**Related sawaal.** `missing-newline-two-values` try karo (ek chhoota hua line break, faltu line ka ulta), phir `debug-line-left` (ek aur faltu line, is baar debug print).

**Interview follow-up.** "Aapka program laptop par pass hota hai par judge par fail." Achha pehla jawab hai: faltu output check karo, jaise prompt ya debug print, phir sample par outputs line by line milao.

> **Note:** Ise apni galti-diary me likho: "output me prompt chhapa". Pehle hafte ke sabse aam Wrong Answers me se ye ek hai.

**Chalao, line by line milao, line dhoondho, ek cheez theek karo, dobara chalao: poora tareeka bas yahi hai.**
