## Samasya

**Sort kiye hue SMS se words ki ginti seekho aur usse har naye SMS ka folder chuno, uske score aur anjaan words ki ginti ke saath.**

```text
Input                    Output
1                        0 -3.69717826 0
2 2 2 1                  1 -2.19722458 1
0 Win a prize! Win now
1 Call me now
WIN now
call bank
```

Folder 0 mein 5 words hain aur vocabulary mein 6, isliye uska divisor 11 hai. "win" do baar aaya aur "now" ek baar: 1/2 · 3/11 · 2/11 ka log -3.69717826 hai.

## Samasya samjho

- Repeat gine jaate hain, training mein bhi aur naye SMS mein bhi.
- Vocabulary saare folders ke training SMS se milkar banti hai, naye SMS se kabhi nahi.
- Jis folder mein training SMS nahi, uska hissa 0 hai, isliye uska score `-inf` hai.

> **Note:** Sirf nishaanon wala training SMS koi word nahi jodta, par apne folder ke hisse mein phir bhi gina jaata hai.

## Hal tak pahuncho

### Example 1: do chhote folders

Folder 0 mein "tea tea milk" hai aur folder 1 mein "milk", alpha 1 hai, isliye V 2 hai. Divisors 5 aur 3 hain. "tea rice" mein "rice" chhoda jaata hai. Folder 0 se 1/2 · 3/5 = 0.3 aur folder 1 se 1/2 · 1/3 = 0.167 milta hai. Folder 0 jeetta hai, 1 word chhoda gaya.

**Kyun ye example?** Isme ek repeat hai, ek anjaan word, aur ek word jo ek folder ne kabhi nahi dekha.

### Brute force

Har folder ki ek dictionary aur har word aur folder ke liye ek log. 20 folders aur hazaron words par ye paanch lakh se zyada lookups aur logs hain.

### Optimal

Dictionary se words ko number do. Folder aur word ka joda `folder * V + word` ban jaata hai, isliye ek `bincount` poori table bhar deta hai. Logs ek baar lo. Naye SMS ke liye jaane hue words ka ek lamba array rakho aur unke owners ka doosra; owners par weighted `bincount` har folder ke liye logs jod deta hai.

## Code likho

Input padho, `sort_texts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(all words · K) hai aur extra space O(K · V + known words of the new SMS · K) hai.

Aam galti: Vocabulary mein naye SMS ke words bhi daal dena. V badalta hai, isliye har chance badalta hai, aur anjaan word SMS ko kam words wale folder ki taraf dhakelne lagta hai.

**Pehle words ki list seekho, use band karo, aur tabhi naye messages padho.**
