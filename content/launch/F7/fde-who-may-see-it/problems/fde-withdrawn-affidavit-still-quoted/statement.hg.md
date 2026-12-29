Ek client ne apna affidavit wapas le liya, aur records clerk Farida ne file delete kar di. Do din baad firm ke helper ne ek junior ko usi ki ek line quote kar di, aur search box ab bhi ek aisa word suggest kar raha tha jo sirf us affidavit mein tha. File shelf se gayi, par index se nahi.

**`remove_file(index, file_id)` likho.** `index` ko wahin badlo taaki is file ka kuch na bache, aur return karo ki kitne parts gaye.

`index` mein do dicts hain:

- `index["parts"]`: part ki ID se `{"files": [...], "words": [...]}` tak. Files parts mein kaati jaati hain. Ek hi page aksar kai files mein laga hota hai (rent deed, ID proof), isliye wo **ek baar** rakha jaata hai, aur `files` un sab files ke naam deta hai jinme wo hai. `words` uske alag-alag words hain.
- `index["words"]`: word se un sab parts ki IDs ki list tak jinme wo word hai.

Ye karo:

1. Jis part mein ye file hai, uske `files` se ise hatao. Jo part kisi aur file mein ab bhi hai, wo apne saare words ke saath **rahega**.
2. Jo part ab kisi file mein nahi, wo jaayega: `index["parts"]` se, aur apne har word ki list se.
3. Jis word ki list ab khaali hai, wo `index["words"]` se jaayega, kyunki search box wahan mila har word suggest karta hai.

Return karo ki step 2 mein kitne parts gaye. Agar index is file ko nahi jaanta (delete ki khabar do baar aa sakti hai), to kuch mat badlo aur 0 return karo.

Function ke aas paas ka program index banata hai, har delete par tumhe call karta hai, aur beech mein search karta hai.
