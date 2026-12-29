## Samasya

**Chain wale log ko khud usse aur kaagaz par rakhe seals se jaancho.**

```text
Input
1
{"lines": [{"n": 1, "body": {"who": "meera", "what": "open R1"}, "digest": "1fc1794cc3cb", "prev": "000000000000", "seal": "07c05bf1d88d"}, {"n": 2, "body": {"who": "b.das", "what": "open R900"}, "digest": "d4a99f4ef761", "prev": "07c05bf1d88d", "seal": "538a06c1d2e8"}, {"n": 3, "body": {"who": "zubin", "what": "open R3"}, "digest": "c371b6b3f9f8", "prev": "538a06c1d2e8", "seal": "531b71513e21"}], "slips": [{"n": 1, "seal": "07c05bf1d88d"}], "emptied": [], "start": "000000000000"}

Output
{"findings": [[2, "body"]], "proven": 1, "window": null}
```

Line 2 mein purane digest ke neeche naya body hai, isliye wahan sirf `body` milta hai. Uska seal chhua nahi gaya aur line 3 usi se aage badhti hai, isliye chain khud poori hai. 1 wali slip milti hai aur finding se pehle hai: 1 tak saabit hai, aur `window` `null` hai.

## Samasya samjho

- Finding us line ki hai jo galat hai, uske baad wali lines ki nahi.
- Digest ki wajah se body khaali ho sakta hai aur chain nahi tootti.
- `window` sirf slips ke baare mein hai, `findings` sirf book ke baare mein.

> **Note:** Slip un logon ki pahunch se bahar honi chahiye jo file likh sakte hain. Usi folder mein rakhi slip kuch saabit nahi karti.

## Hal tak pahuncho

### Example 1: ek saavdhaan jaalsaaz

Chaar lines, slips 2 aur 4 par. Wo line 3 badalta hai aur 3 aur 4 ke seal dobara nikalta hai. Walk ko kuch nahi milta. Slip 2 milti hai, slip 4 nahi, isliye window 3 se 4 hai aur 2 tak saabit hai.

**Kyun ye example?** Akeli book bilkul theek dikhti hai; sirf kaagaz alag baat kehta hai.

### Brute force

Poori book par ek ek sawaal poochho aur jawab sort karo, phir har slip ko usse pehle ki saari slips ke saath jaancho. Har hissa saada hai, par wahi lines baar baar padhi jaati hain.

### Optimal

Pichhla number aur likha hua seal lekar ek baar chalo, aur har line par paanch sawaal poochho. Har number ka seal yaad rakho. Phir slips par chalo aur pehli na milne wali par ruko; usse pehle `proven` tab tak aage badhta hai jab tak slip pehli finding se pehle ho.

## Code likho

Input padho, `check_book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + s) per case hai aur extra space O(n) hai.

Aam galti: Us seal se aage badhna jo line ka hona chahiye tha. Tab ek badlaav do jaisa dikhta hai, aur jiske baad naye seal hain wo galtiyon se bhari book jaisa.

**Chain laaparwah badlaav dikhati hai; kahin aur rakha seal saavdhaan wale dikhata hai.**
