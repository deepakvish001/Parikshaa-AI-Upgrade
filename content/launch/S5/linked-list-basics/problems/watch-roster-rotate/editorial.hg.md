## Samasya

**`n` guards ka ek roster ek chain hai: `h` sabse upar hai aur `next[i]` `i` ke baad wala guard (`0` = koi nahi). Har hafte aakhri guard upar aa jaata hai. `k` hafton ke baad roster print karo, jahan `k` `10^18` ho sakta hai, `O(n)` time aur `O(1)` extra memory me relink karke.**

```text
Input                        Output
1                            142 158 104 117 125 131
6 3 8
125 142 104 158 117 131
6 4 5 0 1 2
```

Guard 3 se roster `3 5 1 6 2 4` hai, badges `104 117 125 131 142 158` ke saath. 6 hafton ke baad roster wapas wahin aa jaata hai jahan shuru hua tha, to 8 hafte 2 hafton jaisa kaam karte hain: aakhri do guards upar aate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab `5 · 10^4` jaise chhote number ke bagal me `10^18` jaisa bahut bada number dikhe, to poochho "kya process dohraata hai?" Yahan dohraata hai, har `n` hafte me, aur poori chaabi yahi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har roster **links ki ek chain** hai: `h` upar wala guard hai, `next[i]` `i` ke baad wala guard.
- Ek hafta **aakhri** guard ko **upar** le jaata hai. Ye ek jagah ka **right rotation** hai.
- `k` hafton ke baad aakhri `k` guards (agar `k < n`) upar aa gaye hain, apne purane kram me.
- `k` `10^18` ho sakta hai, to hum hafte ek-ek karke nahi kar sakte, aur `k` ko **64-bit** integer chahiye.
- Hum relink karte hain: sirf `next` links badalte hain, aur extra memory `O(1)` hai.
- **Upar wala guard aksar badalta hai**, to function naya top lautata hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int rotateRight(vector<int>& nxt, int head, long long k) {
    // count the guards and find the last one
    // reduce k; if nothing moves, return head
    // find the new last guard; cut and re-join; return the new top
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, upar wala guard, `k`) aur bahar kya aata hai (naya upar wala guard). Naya kram `nxt` ke andar rehta hai.

### Input ke baare me sawaal

- Kya roster me ek guard ho sakta hai? **Haan.** Wo kabhi nahi badalta.
- Kya `k` `0` ho sakta hai? **Haan.** Tab kuch nahi badalta.
- Kya `k` `n` se bada ho sakta hai? **Haan**, bahut bada: `10^18` tak.
- Kya `k` `n` ka theek multiple ho sakta hai? **Haan.** Tab bhi kuch nahi badalta. Ye case ek aam pehli koshish tod deta hai.
- Kya hum bina chale `n` jaante hain? **Haan**, input use deta hai. Par function ko sirf links milte hain, to wo ginta hai; asli nodes ke saath tumhe hamesha ginna padta.
- Kitna bada? **`10^4` rosters tak, kul milakar zyada se zyada `5 · 10^4` guards.**

### Output ke baare me sawaal

- Kya print karna hai? **Badge numbers**, naye top se.
- Kya do outputs sahi ho sakte hain? **Nahi.** Rotation `k` se tay hai.

> **Note:** `k` 32-bit `int` me nahi samaata. C++ aur C me `long long` lo, Java me `long`, aur JavaScript me use `BigInt` ki tarah padho, kyunki `Number` `2^53` ke upar har integer theek se nahi rakh sakta.

### Kya store karein

Input ek **array pool** hai: guard `i` node `i` hai, `badge[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Yahan hume koi dummy nahi chahiye, aur sirf kuch variables: ginti `n`, purana aakhri guard `tail`, naya aakhri guard `new_tail`, aur naya top `new_head`.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har roster ko badge se likhte hain, upar se, `n = 5` ke saath.

```text
1 2 3 4 5    k = 2    ->  4 5 1 2 3
```

**Kyun ye example?** Do hafte aakhri do guards, `4` aur `5`, ko upar le aate hain, unke purane kram me. Roster do hisson me bant-ta hai, `1 2 3` aur `4 5`, aur hisse jagah badal lete hain.

```text
1 2 3 4 5    k = 5    ->  1 2 3 4 5
```

**Kyun ye example?** 5 hafton ke baad har guard ki ek baar upar jaane ki baari aa chuki hai, aur roster wapas shuru par hai. To `k` aur `k - 5` ek hi roster dete hain, aur aam taur par sirf `k % n` maayne rakhta hai.

```text
1 2 3 4 5    k = 7    ->  4 5 1 2 3
```

**Kyun ye example?** `7 % 5 = 2`, to ye pehle example jaisa hi hai. Yahi idea `10^18` ko ek chhote number me badal deta hai.

Haath se chalane ke liye hum pehla sample lenge. Uske guard numbers mile-jule hain, aur `k = 8` `n = 6` se bada hai, to hume use ghataana padega.

Kuch observations:

- `r = k % n` se rotate karna aakhri `r` guards ko upar le aata hai. Agar `r = 0`, kuch nahi hilta.
- To jawab do tukde adla-badli kiye hue hain: pehle `n - r` guards (inhe `A` kaho) aur aakhri `r` guards (inhe `B` kaho). Naya roster `B` phir `A` hai.
- Unhe adla-badli karne ke liye teen guards chahiye: `A` ka aakhri guard (**nayi tail**), `B` ka pehla guard (**naya head**) aur `B` ka aakhri guard (**purani tail**).
- Sirf **teen links** badalte hain: nayi tail ab roster khatam karti hai, purani tail ab purane head se judti hai, aur jawab naye head se shuru hota hai.

### Brute force

Sabse seedha idea kahani follow karta hai: `k` baar dohraao, "aakhri guard ko upar le jao". Singly linked list me ek move ko aakhri se **pehle** wala guard chahiye, to wo poore roster par chalta hai:

```python
for _ in range(k):
    before = head
    while nxt[nxt[before]] != 0:
        before = nxt[before]
    last = nxt[before]
    nxt[before] = 0
    nxt[last] = head
    head = last
```

Ye sahi hai, aur theek dikhata hai ki ek hafta kya karta hai. Par har hafta `O(n)` leta hai, aur `k` `10^18` ho sakta hai. Ek second me ek arab steps par bhi ye tees saal se zyada lega, to kisi bhi bade `k` par is idea ka time khatam ho jaata hai. Hamare tests me aise bahut hain.

Chakkar dikhte hi pehla sudhaar saaf hai: `k` ki jagah `k % n` hafte lo. Isse ye worst case me `O(n^2)` ho jaata hai, `5 · 10^4` guards ke liye lagbhag `2.5 · 10^9` steps: ab bhi bahut dheema. Hume saare `r` moves ek saath karne honge.

Chhote tests ke liye hum ek alag checker use karte hain: roster ko ek Python list me chalo, use `order[n - r:] + order[:n - r]` se slice karo, aur print karo. Ye `O(n)` hai par roster copy karta hai.

### Optimal

Chalo pehle example ko boxes aur arrows se banate hain. `n = 5`, `r = 2`:

```text
before:  head -> [1] -> [2] -> [3] -> [4] -> [5] -> 0
                               ^ new tail    ^ old tail
after:   head -> [4] -> [5] -> [1] -> [2] -> [3] -> 0
```

Teen links badle: `3` ab `0` ki taraf point karta hai (wo naya aakhri guard hai), `5` ab `1` ki taraf point karta hai (purana top purane aakhri guard ke baad judta hai), aur jawab `4` se shuru hota hai, jo `3` ka `next` tha.

Ye raha plan chaar steps me:

1. Ginte hue aakhri guard tak chalo: isse `n` aur `tail` milte hain.
2. `r = k % n` nikaalo. Agar `r == 0`, to `head` lautao.
3. `head` se `(n - r)`-ve guard tak chalo: wo `new_tail` hai, aur `new_head = nxt[new_tail]`.
4. `nxt[new_tail] = 0` aur `nxt[tail] = head` set karo. `new_head` lautao.

```python
def rotate_right(nxt, head, k):
    n = 1
    tail = head
    while nxt[tail] != 0:
        tail = nxt[tail]
        n += 1
    r = k % n
    if r == 0:
        return head
    new_tail = head
    for _ in range(n - r - 1):
        new_tail = nxt[new_tail]
    new_head = nxt[new_tail]
    nxt[new_tail] = 0
    nxt[tail] = head
    return new_head
```

`n - r - 1` steps kyun? `new_tail` 1st guard par shuru hota hai, aur har step use ek jagah neeche le jaata hai. `n - r - 1` steps ke baad wo guard number `n - r` par hai, jo hissa `A` ka aakhri guard hai.

Chalo pehla sample haath se chalaate hain. Roster `3 5 1 6 2 4` hai, badges `104 117 125 131 142 158` ke saath, aur `k = 8`.

```text
step 1, counting:  tail = 3 (n = 1), 5 (2), 1 (3), 6 (4), 2 (5), 4 (6); nxt[4] = 0, stop
step 2:            r = 8 % 6 = 2, not 0
step 3, finding:   n - r - 1 = 3 steps: new_tail = 3 -> 5 -> 1 -> 6
                   new_head = nxt[6] = 2
step 4, relink:    nxt[6] = 0       (6 is the new last guard)
                   nxt[4] = 3       (old last guard 4 -> old top 3)
answer:            2 4 3 5 1 6  ->  badges 142 158 104 117 125 131
```

Mel khaata hai. Hissa `A` `3 5 1 6` tha aur hissa `B` `2 4`; jawab `B` phir `A` hai.

Ab doosra sample, jo poora kono se bana hai. `k = 0`: `r = 0`, `head` lautao. `n = 3`, `k = 6`: phir `r = 0`, roster bina badle wapas aata hai. `k = 10^18` ke saath ek guard: `r = 10^18 % 1 = 0`, bina badle. `k = 10^18` ke saath saat guards: `10^18 % 7 = 1`, to ye ek move hai, aur aakhri guard `7` upar jaata hai. Har case me sirf `r` maayne rakhta hai, aur `r` hamesha `n` se kam hai.

> **Note:** `r == 0` check sirf speed ki trick nahi hai. Uske bina step 3 purani tail tak `n - 1` steps chalta hai, aur `new_head = nxt[tail]` `0` hai: roster kho jaata hai. Jab kisi formula ki ek "kuch nahi karna" value ho, to formula use karne se pehle uske liye jaancho.

Ye hamesha sahi kyun hai? `r` hafton ke baad, jo guard jagah `n - r + 1` par tha (`B` ka pehla guard), wo upar pahunch gaya hai, aur har guard apne hisse ke andar apne padosi rakhta hai. `A` ke andar kuch nahi badla, `B` ke andar kuch nahi badla, aur sirf naye padosi hain "`B` ka aakhri, phir `A` ka pehla", jo `nxt[tail] = head` hai. Naya end `A` ka aakhri hai, jo `nxt[new_tail] = 0` hai. Theek yahi do links hum badalte hain.

Ek mazedaar variant bhi hai: pehle `nxt[tail] = head` se roster ko gola bana do, phir purani tail se `n - r` steps chal kar nayi tail tak jao aur wahan kaato. Ye `r == 0` ko bhi khud sambhal leta hai, kyunki tab wo wapas purani tail tak chalta hai aur wahin kaat-ta hai jahan roster pehle khatam hota tha. Dono versions `O(n)` hain.

Asli nodes ke saath code waisa hi padhta hai, ek-ek arrow. C++ me ginne wali walk `while (tail->next) { tail = tail->next; n++; }` hai, dhoondhne wali walk `newTail = newTail->next` ko theek `n - r - 1` baar chalati hai, aur relink `newHead = newTail->next; newTail->next = nullptr; tail->next = head;` hai. Java me `nullptr` ki jagah `null` aata hai. Koi node na banta hai na free hota hai: rotation sirf pehle se maujood nodes ko dobara taangta hai, isi wajah se extra memory mutthi bhar variables hai. Array version aur pointer version wahi boxes aur arrows hain, do tarah se banaye hue.

Ab chaar galat mod jo dekhne laayak hain.

**Galat mod 1: ek-ek hafta.** Upar wala brute force. Sahi, par `O(n · k)`. **Seekh: jab process `n` ke period se dohraaye, to pehle count ko `% n` se ghatao, aur phir bache steps ek saath karne ka tareeka dhoondho.**

**Galat mod 2: cut bhool jaana.**

```java
Guard newHead = newTail.next;
tail.next = head;          // join the old top after the old tail
return newHead;            // but newTail.next still points to newHead
```

Roster ab ek gola hai: `2 4 3 5 1 6 2 4 3 …`. Print karne wala loop kabhi `null` se nahi milta, aur program time ya memory ke liye roka jaata hai. **Seekh: jab list ka end hilta hai, naye aakhri node ko null `next` milna chahiye, har baar.**

**Galat mod 3: `r == 0` check nahi.** `k = 6` aur `n = 3` ke saath walk aakhri guard par khatam hoti hai aur naya top "koi nahi" hai. Hamare C++ version me ye us roster ke liye kuch bhi print nahi karta. **Seekh: `k = 0`, `k = n` aur `k = 2n` jaan-boojh kar test karo; yahi wo inputs hain jahan "`r` guards hilao" ka matlab "koi nahi hilao" hai.**

**Galat mod 4: galat taraf ghumana.** `n - r` ki jagah `r` steps chalna pehle `r` guards ko neeche daal deta hai. Ye **left** rotation hai. `n = 5` aur `r = 2` ke saath `4 5 1 2 3` ki jagah `3 4 5 1 2` banta hai. **Seekh: apni disha ek chhote example par haath se jaancho: ek hafte baad upar kaun hai?**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `k` 64-bit variable (`long long`, `long`, `BigInt`) me padha gaya? Haan.
- Kya ginne wali walk `head` par `n = 1` se shuru hoti hai aur aakhri guard par rukti hai? Haan.
- Kya `r = k % n` hai, aur kya `r == 0` par hum `head` lautate hain? Haan.
- Kya dhoondhne wali walk `head` se `n - r - 1` steps leti hai? Haan.
- Kya hum `nxt[new_tail] = 0` set karne se **pehle** `new_head = nxt[new_tail]` padhte hain? Haan.
- Kya hum `nxt[tail] = head` jodte hain, aur `new_head` lautate hain? Haan.

[[code-tabs]]

JavaScript version `k` ko `BigInt` ki tarah padhta hai aur `k % BigInt(n)` leta hai, jo chhota hai, to loop ke liye shesh ko wapas `Number` bana deta hai. Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: pehle frames guards ginte hain, agle frames naye aakhri guard tak chalte hain, aur aakhri frame kaatta aur dobara jodta hai.

[[visual:roster-dry-run]]

### Time complexity kya hai?

Ginne wali walk `n - 1` steps hai. Dhoondhne wali walk `n - r - 1` steps hai, `n` se kam. Relinking do steps hai. To time complexity har roster ke liye `O(n)` hai, `k` kuch bhi ho, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`. `k % n` nikaalna ek operation hai. Hafte-dar-hafte wala idea `O(n · k)` tha.

### Space complexity kya hai?

Hum kuch variables use karte hain: `n`, `r`, `tail`, `new_tail` aur `new_head`. Ye `O(1)` extra space hai. Slicing checker ko poore roster ki copy chahiye thi.

### Dilchasp observations

- `r` se right rotation `n - r` se left rotation jaisa hi hai. Dono ek hi cut point batate hain.
- Rotation kabhi nahi badalta ki ek hisse ke andar kaun padosi hai. Isi wajah se sirf do links badalte hain, plus naya head.
- Asli nodes ke saath ginne wali walk zaroori hai, kyunki list apni lambai nahi jaanti. Agar list class ek `size` field aur `tail` pointer rakhe, to step 1 gaayab ho jaata hai, par step 3 ko phir bhi walk chahiye.
- `r` se har rotation `n - r` se rotation karke wapas kiya ja sakta hai. To `k` hafton aur phir `n - k % n` aur hafton ke baad roster shuru par wapas hai, jo tumhare code ka ek jaldi wala self-check hai.
- `k % n` surakshit hai kyunki `n ≥ 1`. Bina guards wale roster ko `% 0` se bachne ke liye apna check chahiye hota.
- Array har element copy karke rotate hota. List do links badal kar rotate hoti hai, kahan kaatna hai ye dhoondhne ki ek walk ke baad. Ye un kuch jagahon me se ek hai jahan list rotation array rotation se sasta hai.

### Aam galtiyan

- `k` ko pehle ghataane ki jagah `k` akele moves karna.
- `k` ko 32-bit `int` me rakhna.
- `nxt[new_tail] = 0` bhool jaana, jo roster ko gola bana deta hai.
- `r == 0` case bhool jaana, jo roster kho deta hai.
- `n - r` ki jagah `r` steps chalna, jo left rotate karta hai.
- `new_head` ki jagah purana `head` lautana.
- Cut ke baad `new_head` padhna, jab `nxt[new_tail]` pehle hi `0` hai.

### Brute force se milaan

Slicing checker stress test ka perfect saathi hai. `0` se `3n` tak ke `k` ke saath chhote rosters banao, taaki `k = 0`, `k = n`, `k = n - 1` aur `k > n` sab ho, saath me `10^18` ke paas kuch `k`. "Cut nahi" wala bug kisi bhi `r ≠ 0` par fail hota hai, "`r == 0` check nahi" wale bug ko `n` ka multiple chahiye, aur "left" wale bug ko `r ≠ n - r`. Har run ko time limit do, taaki loop wala program jaldi fail ho.

### Hamare tests kin edge cases ko jaanchte hain

`k = 0` aur bahut bade `k` ke saath ek guard, odd aur even `k` ke saath do guards, `k = n`, `k = n - 1`, `k = 1`, `k = 2n + 2`, `k = 10^18` aur `10^18 - 1`, `n` ke multiples, `0 < k < n` wale hazaaron chhote rosters (cut ke liye `anti` test), aur bahut bade `k` ke saath `5 · 10^4` guards ke rosters.

### Interview follow-ups

- "`k` se left rotate karo." `r = k % n` lo aur `(n - r)`-ve ki jagah `r`-ve node ke baad kaato.
- "`O(1)` extra space ke saath array ko in place rotate karo." Poora array ulto, phir pehle `r` aur aakhri `n - r` elements ulto.
- "Doubly linked list rotate karo." Wahi cut aur join, par har badle link ka ek `prev` saathi hai jo bhi badalna chahiye.

**Seekh: jab koi step har `n` baar me dohraaye, to `k` ko `k % n` tak ghatao; phir rotation bas ek cut aur ek join hai: naya aakhri node dhoondho, list wahan khatam karo, aur purane aage ke hisse ko purani tail ke baad taang do.**
