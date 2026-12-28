Hostel ki chat mein ek hi Hindi word `nahi`, `nahin`, `nahee` aur `nahiii` likha jaata hai. Model ke liye ye chaar alag words hain. Humein har word ki ek spelling chahiye, aur wo jo log sabse zyada likhte hain.

Pehle har word ko ek **key** milti hai, in paanch rules se, har rule ek baar, isi order mein:

1. Do ya zyada `e` ka run ek `i` banta hai. Do ya zyada `o` ka run ek `u` banta hai.
2. Har `ph` banta hai `f`, phir har `w` banta hai `v`, aur har `z` banta hai `j`.
3. `b c d g j k t` mein se kisi letter ke theek baad aane wala `h` ka poora run hata diya jaata hai.
4. Ek hi letter ka har run ek letter ban jaata hai.
5. Agar word mein ab 4 ya zyada letters hain aur wo vowel (`a e i o u`) aur phir `n` par khatam hota hai, to wo `n` hata diya jaata hai.

Jaise `theek` banta hai `thik`, phir `tik`. Key sirf group ka label hai; uska sundar dikhna zaroori nahi.

Ek hi key wale words ek **group** hain. Group ka har word us spelling mein badla jaata hai jo chat mein us group mein sabse zyada baar aayi. Kai spellings barabar baar aayi hon to sabse chhoti lo; phir bhi barabar hon to alphabetical order mein pehli.

Kuch words ek jaise dikhte hain par matlab alag hai, jaise `hai` aur `hain`. `keep` ke words **poori tarah bahar** rehte hain: wo jaise hain waise rehte hain, aur kisi group mein nahi gine jaate.

**`one_spelling(words, keep)` likho.** `words` chat hai, words ki list, aur `keep` bhi words ki list. `(new_words, changed, spellings)` return karo: nayi list usi order mein, kitni jagah word pehle se alag hai, aur nayi list mein kitne alag alag words hain.
