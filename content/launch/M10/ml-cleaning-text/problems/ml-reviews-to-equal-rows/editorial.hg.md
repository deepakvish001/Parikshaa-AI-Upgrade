## Samasya

**Purane reviews se word list banao, phir naye reviews ko ek chaudai ki ids ki rows mein likho, saath mein mask aur unknown share.**

```text
Input                            Output
1                                4 0.500000
3 2 2 2 3                        3 1 2
4 kapda accha rang accha         1 0 0
4 rang halka kapda accha         1 1 1
2 silai kharab                   1 0 0
5 bahut accha kapda nahi accha
1 rang
```

Pehla naya review sirf `kapda nahi accha` rakhta hai, jisse `3 1 2` milta hai. Doosra `rang` hai, unknown, aur do zeros. Chaar asli words mein do unknown hain: 0.5.

## Samasya samjho

- List sirf `train` se banti hai. Jo word sirf `new` mein dikha, wo unknown hai.
- `max_words` asli words ki seema hai; ids `0` aur `1` uske upar se hain.
- Padding word nahi hai, isliye share mein nahi aati.

> **Note:** Naye reviews se bhi words seekh liye to unknown share utna achha dikhega jitna model ke asli kaam ke din nahi hoga.

## Hal tak pahuncho

### Example 1: chhoti chai ki tapri

Purane words: `chai` 3 baar, `garam` 1, `adrak` 1; `min_count` 1 hai. List hai `chai`, `adrak`, `garam`, ids 2, 3, 4. Width 2 par review `bahut garam chai` ban jaata hai `4 2`, aur kuch unknown nahi.

**Kyun ye example?** Ek hi unknown word us hisse mein tha jo kat gaya, isliye wo share mein nahi aana chahiye.

### Brute force

Baar baar bacha hua sabse bada count chuno, aur har word list mein dhoondho. 50,000 alag words par ye ek billion se zyada steps hain.

### Optimal

Dictionary se gino. Ek baar (ghatta count, word) key se sort karo. List ko word se id wali dictionary banao, taaki har look-up ek step ka ho. Zeros ki table banao, har review ke aakhri `width` words lo aur unki ids left se likho. Jitni jagah likhi, utni jagah mask ko one karo.

## Code likho

Input padho, `reviews_to_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W + V log V + b · width) hai aur extra space O(W + b · width) hai.

Aam galti: Sirf count se sort karna. Tab barabar count wale words padhne ke order mein rehte hain, aur wahi reviews doosre order mein alag ids dete hain.

**Ids purane text par ek baar tay karo, phir unhe sirf dekho.**
