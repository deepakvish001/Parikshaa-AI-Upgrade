## Samasya

**Tay kiye hue words aise baanto ki har part ki baat pahunche aur kam se kam bekaar jaaye.**

```text
Input
1
{"budget": 500, "fixed": 300, "parts": [{"name": "exam", "percent": 50, "passages": [{"rule": "E-7", "words": 59}, {"rule": "E-9", "words": 79}, {"rule": "E-2", "words": 60}]}, {"name": "hostel", "percent": 50, "passages": [{"rule": "H-4", "words": 39}]}]}

Output
{"free": 20, "take": {"exam": ["E-7", "E-9"], "hostel": ["H-4"]}}
```

Dono parts ko 100 milte hain. Exam part 60 leta hai, hostel part 40, aur 100 ke pot mein phir `E-9` ke 80 words aa jaate hain.

## Samasya samjho

- `fixed` sabse pehle ghat-ta hai: jis prompt mein jawab ki jagah nahi, wo bekaar hai.
- Number wala ek extra word dono rounds mein ginta hai.
- `percent` ka jod 100 hona zaroori nahi; jo kisi ko nahi mila wo pot mein aata hai.

> **Note:** Asli models tokens ginte hain, words nahi. Baantna wahi rehta hai, sirf ginti badalti hai.

## Hal tak pahuncho

### Example 1: exam rules aur ek chhota notice

Rest 50, hisse 50 aur 50 percent. Exam ke passages 20 aur 25 lete hain, notice 10. Round 1 mein exam part apne 25 mein se 20 leta hai, notice 10. Pot 20 hai, aur 25 nahi aata. 20 words bach jaate hain.

**Kyun ye example?** Passage intezaar mein hai phir bhi kuch bachta hai: passages kabhi kaate nahi jaate.

### Brute force

Har part ke shuru ki har lambaai aazmao, kharcha jodo, aur jo sabse lambi jagah mein aaye use rakho. Phir pot ke saath dobara. Wahi jod baar baar lagte hain.

### Optimal

Har part ke liye hue rules ki list rakho; uski length batati hai ki kahan se aage badhna hai. Ek helper di hui jagah mein passages leta hai. Use pehle apni jagah ke saath bulao, phir bache hue pot ke saath.

## Code likho

Input padho, `share_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Doosra round chhod dena. Jis question ko sirf hostel rules chahiye, use paise diye hue words ka ek tihaai hi milta hai.

**Har part ko kam se kam hissa pakka do, aur baaki sab saanjha rakho.**
