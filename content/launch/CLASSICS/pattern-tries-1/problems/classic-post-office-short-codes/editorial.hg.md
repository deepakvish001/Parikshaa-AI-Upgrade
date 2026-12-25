## Samasya

**Note ke har word ko us se shuru hone wale sabse chhote code se badlo.**

```text
Input                        Output
3                            par pin for par
par parcel pin
4
parcels pinned for partner
```

`parcels`, `par` aur `parcel` dono se shuru hota hai, aur chhota `par` jeetta hai. `pinned`, `pin` ban jaata hai. `for` kisi code se shuru nahi hota, to waisa hi rehta hai. `partner`, `par` ban jaata hai.

## Samasya samjho

- Code sirf word ki shuruaat me fit hota hai, beech me kabhi nahi.
- Jab kai codes fit hon, to sabse chhota lagta hai, chahe list me wo kahin bhi ho.
- Word se lamba code us par kabhi fit nahi ho sakta.

> **Note:** Codes kisi bhi kram me aa sakte hain, isliye list ka pehla fit hone wala code hamesha jawab nahi hota.

## Hal tak pahuncho

### Example 1: ek walk jo jaldi ruk jaata hai

Codes `dal` aur `da` lo, aur word `dalda`. Tree me raasta `d`, phir `a` hai. `a` ke baad wala node marked hai, kyunki `da` ek code hai. To hum wahin rukte hain aur jawab `da` hai. `l` tak pahunchte hi nahi. Ab word `dosa` lo. `d` ke baad `o` child nahi hai, to `dosa` waisa hi rehta hai.

**Kyun ye example?** Isse walk ke khatam hone ke dono tareeke dikhte hain: mark par, ya child na milne par.

### Brute force

Har word ke liye har code try karo aur sabse chhota fit hone wala rakho. 10000 codes aur 50000 words par ye 500 million tries hain, jo bahut slow hai.

### Optimal

Sirf word ki shuruaat matter karti hai. Saare codes ek trie me daalo: aisa tree jisme har edge ek letter hai aur mark batata hai ki code kahan khatam hota hai. Word ko root se ek-ek letter chalao. Pehla mark sabse chhota code hai, kyunki chhote codes tree me upar hote hain. Child na mile to koi lamba code bhi fit nahi ho sakta.

## Code likho

Input padho, `shortenWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-short-code-run]]

Time complexity O(total length of codes and words) hai aur extra space O(total length of codes) hai.

Aam galti: jahan walk fail ho wahan word kaat dena. Kuch letters chalna kaafi nahi; wahan code khatam hona chahiye.

**Word ke raaste ka pehla end mark uski sabse chhoti listed shuruaat hai.**
