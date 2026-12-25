## Samasya

**Naam add karo, aur batao ki add hue kisi naam se dots wala pattern match karta hai ya nahi.**

```text
Input      Output
5          yes
add dal    yes
add dam    no
find .am
find d.l
find r..
```

Naam `dal` aur `dam` hain. `.am` me dot `d` ban jaata hai aur `dam` milta hai. `d.l` me dot `a` ban jaata hai. `r..` ke liye shuru me `r` child hi nahi hai, to jawab no hai.

## Samasya samjho

- Dot ek letter ki jagah hai, na zero ki, na do ki.
- Poora naam use hona chahiye: naam ki shuruaat kaafi nahi.
- Search ko sirf usse pehle add hue naam dikhte hain.

> **Note:** Zyada se zyada 3 dots hain, isliye search bahut zyada raaston me nahi bantta.

## Hal tak pahuncho

### Example 1: ek dot jise do baar try karna padta hai

`jai` aur `jon` add karo, phir `j.n` search karo. Root se `j` par jao. Dot par pehle child `a` try karo: uske neeche `n` child nahi hai, to ye raasta fail hai. Wapas aakar child `o` try karo: uske neeche `n` hai, aur wahan ek naam khatam hota hai. Jawab yes hai.

**Kyun ye example?** Dot ke neeche pehli choice fail hoti hai, aur wapas aane par hi naam milta hai.

### Brute force

Har naam ek list me rakho aur pattern ko har ek se milao. 5000 naam aur 5000 searches par ye 25 million naam comparisons hain, Python me bahut slow.

### Optimal

Naam trie me daalo, har edge par ek letter, aur jahan naam khatam ho wahan mark. Search tree me neeche chalta hai. Letter ke liye ek hi child hai, ya koi nahi. Dot ke liye koi bhi child sahi ho sakta hai, to har ek ko baaki pattern ke saath try karo aur pehli success par ruk jao. Add ka kharcha naam ki length hai. Search sirf un raaston ko chhoota hai jo pattern se milte hain.

## Code likho

Ek `NameBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-dot-search-run]]

Time complexity O(L) for an add and for a search without dots; a search with dots visits at most the nodes of the trie hai aur extra space O(total letters of the names) hai.

Aam galti: dot par sirf pehle child par jaana, ya end mark check kiye bina yes bolna.

**Letter ek raasta chunta hai, dot saare raaste try karta hai.**
