## Samasya

**Har word me paas-paas wale same letter ka sabse lamba group dhoondho. Uska letter aur length print karo, aur tie par wo run lo jo pehle aati hai. Function `longestRun(w)` likho.**

```text
Input        Output
2            f 2
coffee       a 3
baaa
```

`coffee` ki runs hain `c`, `o`, `ff` aur `ee`. Do runs ki length sabse lambi hai, 2, aur `ff` pehle aati hai, to `f 2`. `baaa` me run `aaa` ki length 3 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do chhote niyam jawab tay karte hain: tie par kya hota hai, aur kya door-door ka same letter ek saath gina jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume small letters ke `t` **words** milte hain, har line me ek.
- **Run** matlab same letter **paas-paas ke** boxes me, jahan tak wo chale.
- Hume **sabse lambi** run chahiye: uska **letter** aur uski **length**.
- Length me **tie** ho to jo run **pehle** aati hai wo jeetti hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string longestRun(const string& w) {
    // cut the word into runs,
    // keep the longest one, the first on a tie
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (ek letter aur ek number, jaise `f 2`), aur ye ki ye lesson wala run loop hai jiske upar ek chalta hua best hai.

### Word ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme kam se kam 1 letter hai.
- Kya poora word ek run ho sakta hai? **Haan**, jaise `zzzz`.
- Kya har run ki length 1 ho sakti hai? **Haan**, jaise `abc`.
- `aabaa` me `a` ki ek run hai ya do? **Do**. `b` unhe tod deta hai.

### Output ke baare me sawaal

- Sabse chhoti length? **1**. Sabse badi? **Word ki length.**
- Kya hamesha jawab hai? **Haan**.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
coffee   ->  f 2
```

**Kyun ye example?** Chaar runs, aur `ff` aur `ee` ke beech tie. Ye tie wala niyam jaanchta hai.

```text
baaa     ->  a 3
```

**Kyun ye example?** Sabse lambi run **aakhri** hai. Jo loop run ko sirf naya letter aane par compare karta hai, wo ise kabhi compare nahi karta.

```text
abc      ->  a 1
```

**Kyun ye example?** Har run ki length 1 hai. Teeno runs barabar hain, to pehli, `a`, ko jeetna chahiye.

Haath se hum `coffee` chalayenge. Isme chaar runs aur tie hai, aur ye itna chhota hai ki dimaag me aa jaaye.

Kuch observations:

- Har letter **theek ek** run ka hissa hai, to agar runs par ek baar chalein, to har letter ek baar dikhta hai.
- Lesson ka compression loop pehle se word ko runs me kaatta hai aur har run ki length deta hai, `j − i`. Hume bas best yaad rakhna hai.
- Baad wali run ko jagah lene ke liye **strictly** lambi hona chahiye. Poora tie wala niyam bas itna hai.

### Brute force

Pehla idea: har index ko run ki shuruaat maan kar aazmao. Wahan se jab tak letter same rahe aage chalo, aur naapo. Strict `>` ke saath sabse lambi rakho.

```python
for start in range(len(w)):
    end = start
    while end + 1 < len(w) and w[end + 1] == w[start]:
        end += 1
    if end - start + 1 > best_len:
        best_len, best_ch = end - start + 1, w[start]
```

Ye sahi hai. Par `10^5` barabar letters ke word par start `0` lagbhag `10^5` kadam chalta hai, start `1` lagbhag utne hi, aur aise hi: lagbhag `n × n / 2` kadam. Ye ek hi run ko uske andar ke har letter se dobara naapta hai.

### Optimal

Har run ko **ek baar** naapo. Compression loop lo: `i` jahan run shuru hoti hai, `j` tab tak chalta hai jab tak `w[j] == w[i]`. Jab `j` ruke, run ki length `j − i` hai. Wahin use best se compare karo, phir `i = j` karo.

```python
def longest_run(w):
    n = len(w)
    best_ch = w[0]
    best_len = 0
    i = 0
    while i < n:
        j = i
        while j < n and w[j] == w[i]:
            j += 1
        length = j - i
        if length > best_len:
            best_len = length
            best_ch = w[i]
        i = j
    return best_ch + " " + str(best_len)
```

Chalo ise `coffee` par haath se chalate hain, index 0 se:

- `i = 0`: `j` `c` par chalta hai aur 1 par rukta hai. Length `1 − 0 = 1`. `1 > 0`, to best `c 1`. `i = 1`.
- `i = 1`: ek `o`, `j` 2 par rukta hai. Length 1. `1 > 1`? Nahi. `i = 2`.
- `i = 2`: `f`, `f`, `j` 4 par rukta hai. Length 2. `2 > 1`, to best `f 2`. `i = 4`.
- `i = 4`: `e`, `e`, `j` 6 = n tak pahunchta hai. Length 2. `2 > 2`? Nahi. Tie `f` ko rakhta hai. `i = 6`.
- `i = 6 = n`: loop khatam. `f 2` lautao.

> **Note:** Aakhri run loop ke **andar** hi compare hoti hai, jab `j` word ke end par rukta hai. Loop ke baad karne ko kuch nahi bachta. Isiliye ye shakal us counter se zyada safe hai jo sirf naya letter aane par jaancha jaata hai.

Ek galat raasta jo dekhne layak hai: ek counter `cur` rakho, `w[i] == w[i − 1]` par 1 jodo, aur best se sirf `else` me compare karo, jab letter badle. `baaa` par badlaav ek hi baar hota hai, pehle `a` par, aur run `b` compare hoti hai. Run `aaa` ko kabhi badlaav nahi milta, to wo kabhi compare nahi hoti, aur code `b 1` print karta hai. **Seekh: jab tum "group ke end par" kaam karte ho, to aakhri group ko loop ke baad apni alag jaanch chahiye. Ya wahan kaam karo jahan har group poora hota hai, jaise run loop karta hai.**

Ek aur chook: `>` ki jagah `>=`. `coffee` par tab run `ee` jagah le leti hai aur code `e 2` print karta hai. **Strict `>` pehle ko rakhta hai; `>=` aakhri ko.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya andar wala loop `w[j]` padhne se pehle `j < n` jaanchta hai?
- Kya length `j − i` hai, bina `+ 1` ke? (`j` pehle se run ke ek aage hai.)
- Kya comparison strict `>` hai?
- Kya letter aur length saath badalte hain, ek hi `if` me?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko run-dar-run dekhte hain: har run kahan shuru aur khatam hoti hai, uski length, aur ab tak ka best.

[[visual:longest-run-dry-run]]

### Time complexity kya hai?

`j` har letter ko ek baar paar karta hai, aur `i` bas wahan kudta hai jahan `j` ruka. To ek word ka kharcha `O(n)` hai, aur saare words par Time complexity `O(total letters)` hai. Brute force ek letter ke word par `O(n^2)` tha.

### Space complexity kya hai?

`O(1)` extra: `i`, `j`, best letter aur best length.

### Dilchasp observations

- Yahi run loop word ko compress karta hai, uski runs ginta hai, aur uski sabse lambi run dhoondhta hai. Bas `j − i` ke saath kya karte hain wo badalta hai.
- Yahan do nested `while` loops ka matlab `O(n^2)` nahi, kyunki `j` kabhi peeche nahi jaata.
- Wahan compare karna jahan har run poori hoti hai, aakhri run ka special case hata deta hai.

### Aam galtiyan

- Sirf naya letter aane par compare karna, aur aakhri run kho dena.
- `>` ki jagah `>=`, jo barabar runs me se aakhri print karta hai.
- Nayi run par counter ko `0` par reset karna; naya letter pehle se 1 ki run banata hai.
- Alag jagahon ke ek letter ki ginti jodna, jo counting wali samasya hai, ye nahi.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter ke words, do barabar aur do alag letters, `10^5` letters ka ek hi letter wala poora word, aise words jinme koi do padosi barabar nahi, end aur beech me sabse lambi run, do aur teen runs ke beech tie, aur alag runs me same letter.

### Interview follow-ups

- "Print karo ki sabse lambi run kahan shuru hoti hai." Length ke saath `i` bhi save karo.
- "Runs ki ginti print karo." Har baar `j` ruke to 1 jodo.

**Seekh nayi baat ko purani se jodti hai: sabse lambi run arrays wala max pattern hai, un lengths par jo compression loop hume deta hai.**
