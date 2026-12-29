## Samasya

**Ek hi reports readers aur writers ko dikhao, aur har taraf ko sirf uske apne methods do.**

```text
Input                     Output
7                         ok
write asha sales good     ok
write ravi stock low      ok
write asha sales better   sales stock
titles                    good better
lines sales               ravi
by stock                  ok
erase ravi stock
```

`asha` do lines likhti hai, `ravi` ek. Reader un sabse purana hai aur phir bhi sab dikhata hai, kyunki wo unhi reports ko dekhta hai.

## Samasya samjho

- Return type mein interface dena baaki methods ko sirf chhupata hai. Alag object ke paas wo hote hi nahi.
- Author writer ke chehre ka hai, store ka nahi. Isliye kai writers baari baari kaam kar sakte hain.
- Bahar jaane wali list copy hai, warna wo bhes badla hua writer hai.

> **Note:** Dono chehre ek hi collection par khuli chhoti, zinda khidkiyan hain.

## Hal tak pahuncho

### Example 1: do teachers wala school

`neha` `trip` mein `bus` line likhti hai. `omar` `food` jodne ki koshish karta hai aur `false` paata hai. `neha` `trip` hata deti hai. Ab `omar` `trip` mein `food` likhta hai, aur `authorOf` `omar` batata hai.

**Kyun ye example?** `omar` ki wahi call pehle fail hoti hai aur baad mein chalti hai, sirf isliye ki maalik badal gaya.

### Brute force

`ReportStore` ko dono interface implement karne do aur khud ko return karne do. Chhota hai. Par ek cast reader ko writer bana deta hai, aur store mein ek hi author ki jagah hai, jo aakhir mein aaya.

### Optimal

`ReaderFace` aur `WriterFace` ko reports ka wahi collection milta hai. `WriterFace` apna author bhi rakhta hai aur har badlaav se pehle use maalik se milata hai. `ReportStore` sirf chehre banata hai. Kuch bhi barabar rakhna nahi padta, kyunki collection ek hi hai.

```text
  «interface»                          «interface»
  ReportReader                         ReportWriter
  titles, lines, authorOf              write, erase
       ^                                    ^
       |          makes     makes           |
  ReaderFace <------ ReportStore ----> WriterFace (author)
       |             reader, writer         |
       |                   |                |
       +------------> the reports <---------+
                   title: author, lines
```

## Code likho

Ek `ReportStore` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a write, O(n) for a list hai aur extra space O(n) hai.

Aam galti: Chehra banate waqt reports ki copy karna. Tab reader us pal ki photo hai aur baad ki report kabhi nahi dekhta.

**Wahi sabse chhota chehra do jisse kaam ho jaaye, aur use sach ka object banao.**
