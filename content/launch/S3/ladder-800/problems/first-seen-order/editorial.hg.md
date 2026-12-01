## Samasya

**`t` subah hain. Har ek par register `n` doodh ke cans ke member numbers us order me list karta hai jisme wo aaye. Print karo kitne alag kisaan aaye, phir kisaan unke pehle can ke order me, phir usi order me har kisaan ke cans ki ginti.**

```
Input:
2
7
12 40 12 40 40 75 12
4
5 5 5 5

Output:
3
12 40 75
3 3 1
1
5
4
```

Pehli subah kisaan 12 1st can laata hai, kisaan 40 2nd, aur kisaan 75 pehli baar 6th can par aata hai. To order `12 40 75` hai. Kisaan 12 3 cans laata hai, kisaan 40 3 aur kisaan 75 1. Doosri subah sirf kisaan 5 aata hai, 4 cans ke saath.

## Samasya samjho

Kahaani: Anand ki doodh society me clerk har can par 1 member number likhta hai. Secretary ek payment sheet chahta hai jisme har kisaan ek baar ho, unke pehle can ke order me, aur unke cans ki ginti. Kahaani ke bina: numbers ki list di gayi hai, alag values ko pehli baar aane ke order me list karo, aur har ek ki ginti.

Is chapter me topic tags nahi, to clues ke liye statement padhte hain.

**Statement me clue.** Statement ke 3 hisse tools ki taraf ishaara karte hain, aur un me se 1 jaal chhupata hai.

- **"The number of cans they brought".** Har kisaan ke liye chahiye ki uska number kitni baar aata hai. Ye frequency count hai: number se counter tak ka lookup.
- **"`1 ≤ a_i ≤ 10^9`".** Numbers bade aur bikhre hue hain. Member number se index hone wale array ko `10^9` cells chahiye, bahut bada. To lookup hash map (`unordered_map`, `HashMap`, `dict`, `Map`) hona chahiye, ya hum sort karein.
- **"In the order in which their first can arrived".** Yahi vaakya output tay karta hai. Ye "member number se sorted" nahi, aur "koi bhi order" bhi nahi. Order register se hi aata hai: koi number pehli baar jahan aata hai wahi uski jagah tay karta hai.

> **Note:** Jab statement output ka order tay kare, use ek alag requirement ki tarah padho. Sahi ginna aadhi problem hai; sahi order me print karna doosra aadha, aur checker dono ko exactly compare karta hai.

**Output format.** Har subah ke liye 3 lines: `k`, phir `k` numbers, phir `k` counts. Line par numbers ek-ek space se alag. `t` subah ke saath theek `3t` lines hain. Ye shape sahi karna utna hi zaroori hai jitna numbers sahi karna: "number count" jodiyan alag lines par print karna, ya saari subah 1 line par, galat jawab hai chahe har number sahi ho.

Size: `n` ka sum `10^5` tak, to total O(`n`) ya O(`n log n`) theek hai, aur 1 lambi subah par O(`n^2`) nahi.

Hal ka dhaancha:

```
read t -> for each morning: read n numbers -> count in a map, record first appearances in a list -> print k, the list, the counts
```

## Hal tak pahuncho

Kaam 2 chhote kaamon me bant jaata hai.

1. Har kisaan ke cans **gino**.
2. Kisaanon ko unke pehle can se **order** karo.

**Ginna.** Register par ek baar chalo. Member number se count tak ka ek map `cnt` rakho. Number `x` wale har can ke liye `cnt[x]` me 1 jodo. Aakhir me `cnt[x]` kisaan `x` ke cans ki ginti hai.

**Order.** Jab hum `x` se pehli baar milte hain, wo abhi `cnt` me nahi hota. Wahi pal theek "`x` ka pehla can" hai. To usi pal `x` ko ek list `order` me append karo. `x` ka har baad wala can use pehle se map me paata hai aur sirf count badhata hai. Aakhir me `order` me har kisaan ek baar hai, unke pehle can ke order me.

Phir `len(order)`, list `order`, aur `order` ke har `x` ke liye `cnt[x]` print karo.

**Example 1:** `12 40 12 40 40 75 12`.

**Kyun ye example?** Ye sample 1 hai, aur kisaanon ke aane-jaane mile-jule hain. Chalo: `12` naya hai, `order = [12]`. `40` naya hai, `order = [12, 40]`. `12` phir se, `cnt[12] = 2`. `40` phir, aur phir: `cnt[40] = 3`. `75` naya hai, `order = [12, 40, 75]`. `12` phir: `cnt[12] = 3`. Output `3`, `12 40 75`, `3 3 1` hai.

**Example 2:** `9 7 5 3 1`.

**Kyun ye example?** Har number naya hai, aur wo ghatte order me aate hain. Sahi output `5`, `9 7 5 3 1`, `1 1 1 1 1` hai. Jo program kisaanon ko number se sorted print karta hai wo `1 3 5 7 9` deta hai: wahi kisaan, wahi counts, aur phir bhi galat.

**Example 3:** `20 3 100 20`.

**Kyun ye example?** Iska pehle-can order `20 3 100` hai. Value se sort karna `3 20 100` deta hai, aur numbers ko text ki tarah sort karna `100 20 3` deta hai. Koi sort match nahi karta. Order sach me sirf register se aata hai.

**Example 4:** 2 subah `10 20 10` aur `20 10 20`.

**Kyun ye example?** Dono subah wahi 2 kisaan aate hain, lekin alag pehle order me: pehli subah `10 20` aur doosri subah `20 10`. Counts `2 1` aur `2 1` hain. Agar map ya list subah ke beech khaali nahi hote, to doosri subah kisaanon ke saath shuru hoti hai jo pehle se "dekhe hue" hain, aur order aur counts dono galat aate hain.

**Ek lalchane wala galat mod: sorted map se gino aur map print karo.** C++ me `map<int, int> cnt;` likhna, ginna, aur phir `for (auto &[x, c] : cnt)` se print karna natural lagta hai. Java me yahi `TreeMap` ke saath. Dono samples pass hote hain. **Lekin ye galat jawab deta hai!** `std::map` aur `TreeMap` apni keys sorted rakhte hain, to wo kisaanon ko member number se print karte hain. Dono samples me kisaan sanyog se badhte order me aate hain (`12 40 75`, `5`, `3 8 100`), to wahan sorted order aur pehle-can order ek hi hain. `9 7 5 3 1` par sorted map `1 3 5 7 9` print karta hai. Checker exactly compare karta hai aur use reject karta hai.

**Doosra galat mod: hash map print karo.** "Main `HashMap` / `unordered_map` use karunga, wo tez hain." Isse kuch theek nahi hota. Hash map ka koi order nahi jis par bharosa kiya ja sake: uski keys uske andar ke buckets ke order me aati hain, jo hash codes aur table size par depend karta hai. Java me chhoti `Integer` keys aksar lagbhag sorted aati hain, kyunki `Integer` ka hash code uski apni value hai; badi keys random lagti hain. Sample 1 par Java ka `HashMap` `40 75 12` print karta hai. Python ka `dict` aur JavaScript ka `Map` apvaad hain: wo insertion order rakhne ka vaada karte hain, jo theek pehli-baar-aane ka order hai. Python ka `set` aisa koi vaada nahi karta.

> **Note:** Har language me jaano kaun se containers insertion order rakhte hain. Python `dict` (3.7 se) aur JavaScript `Map`: haan. Java `LinkedHashMap`: haan; `HashMap`: nahi; `TreeMap`: sorted. C++ `map`: sorted; `unordered_map`: koi order nahi. Shak ho to apni list rakho.

**Sahi hone ka proof.** Har can ek baar visit hota hai. Uske kisaan ka count 1 badhta hai, to har count sahi hai. Kisaan `order` me theek ek baar judta hai, us visit par jab wo abhi map me nahi, jo uska pehla can hai. Kisaan us order me append hote hain jisme wo pehle cans aate hain. To `order` theek pehle-can order me kisaan hain.

### Brute force

Bina kisi map ke: har position `i` ke liye kisaan `a_i` naya hai agar number `a_1 ... a_{i-1}` me nahi aata. Naye wale order me jodo. Phir un me se har ek ke cans poora register scan karke gino.

```
order = []
for i = 1 .. n:
    if a_i is not among a_1 .. a_{i-1}: append a_i to order
for x in order:
    count = number of positions j with a_j == x
print len(order), order, counts
```

Worst case me dono hisse O(`n^2`) hain: `10^5` alag kisaanon ke liye lagbhag `10^10` comparisons. Ye saaf sahi hai aur chhoti subah check karne ke liye achcha.

Ek aam aadha-fix "dekha hua" ke liye map rakhta hai lekin Python me `a.count(x)` se, ya har kisaan ke liye poore array par loop se ginta hai. Order sahi hai, lekin count phir bhi har kisaan ke liye poora scan hai: O(`n · k`), jahan `k` kisaanon ki ginti hai. `n = k = 9 · 10^4` ke saath ye lagbhag `8 · 10^9` comparisons hain. Python ka `list.count` C me chalta hai, phir bhi hamari machine par 3 ki limit ke saamne 9 seconds se zyaada laga.

### Optimal

Hash map aur list ke saath 1 pass:

```
cnt = empty hash map, order = empty list
for x in register:
    if x in cnt: cnt[x] = cnt[x] + 1
    else: cnt[x] = 1, append x to order
print len(order)
print order, separated by spaces
print cnt[x] for x in order, separated by spaces
```

Hash map me har can O(1) expected time leta hai, to ek subah O(`n`), aur saari subah O(sum of `n`).

**Doosra tareeka, bina hash map: sort karo, phir order wapas lao.** Har can ko jodi (number, position) ki tarah likho aur jodiyan sort karo. Barabar numbers ab saath baithte hain, aur block ke andar pehli jodi ki position sabse chhoti hai, jo us kisaan ka pehla can hai. Sample 2 ke liye `3 8 3 100 8 3` ban jaata hai `(3,1) (3,3) (3,6) (8,2) (8,5) (100,4)`. Blocks dete hain kisaan 3 pehle can 1 aur 3 cans ke saath, kisaan 8 pehle can 2 aur 2 cans ke saath, aur kisaan 100 pehle can 4 aur 1 can ke saath. In 3 blocks ko pehle can se sort karne par `3 8 100` aur `3 2 1` milte hain. Ye O(`n log n`) hai, ise hashing ki bilkul zaroorat nahi, aur hamara C reference aise hi kaam karta hai. Doosra sort zaroori step hai: uske bina tum wapas sorted order par ho.

**3 lines print karna.** Numbers ko ek-ek space se jodo aur har line newline se khatm karo. Line ke end par extra space aksar checkers maaf kar dete hain, lekin gayab line nahi: 1 kisaan wali subah bhi 3 lines print karti hai, jaise `1`, `5`, `4`. Saari lines 1 buffer me banao aur ek baar likho; `10^4` subah tak ke saath, `endl` ya `System.out.println` se number dar number print karna bina wajah dheema hai.

**C++.** `unordered_map<int, int> cnt;` plus `vector<int> order;`. Rehashing se bachne ke liye `cnt.reserve(2 * n)` call karo. Dono ko subah wale loop ke andar banao, taaki har baar khaali shuru hon. `order` par chal kar print karo. 3 lines 1 `string` me banao aur ek baar print karo.

**Java.** `HashMap<Integer, Integer>` plus `ArrayList<Integer>`, ya ek `LinkedHashMap<Integer, Integer>`, jiska `keySet()` insertion order me hai. Fast reader (`DataInputStream` ya `StreamTokenizer`) se padho, kabhi `Scanner` nahi, aur output 1 `StringBuilder` me banao.

**Python.** Saada `dict` pehle se insertion order rakhta hai, to akela `cnt` kaafi hai: `list(cnt)` pehle-can order hai. Hamara reference phir bhi ek alag `order` list rakhta hai, kyunki isse idea dikhta hai aur ye har language me ek jaisa kaam karta hai.

**JavaScript.** `Map` insertion order rakhta hai: `[...cnt.keys()]` aur `[...cnt.values()]` 2 output lines hain. Number keys ke saath saada object `{}` mat use karo: object integer jaisi keys ko badhte numeric order me list karta hai, jo phir se sorted-map jaal hai.

**C.** Standard library me hash map nahi. Jodiyan (number, position) sort karo, barabar numbers ke har block ko gino aur block ki sabse chhoti position yaad rakho, phir blocks ko us position se sort karo. Ye O(`n log n`) hai, aur ye bhi dikhata hai ki order wapas laane ke liye sirf pehli position chahiye.

## Code likho

Type karne se pehle check karo:

- Kya map aur list har subah naye bante hain?
- Kya kisaan list me sirf apne pehle can par judta hai?
- Kya output list par chal kar print hota hai, map par nahi?
- Kya har subah theek 3 lines hain, numbers ke beech ek-ek space?
- Kya count wali line kisaan wali line ke same order me hai?

[[code-tabs]]

Saare 5 versions register par ek baar chalte hain. Pehli baar dikhe kisaan ko count 1 milta hai aur wo order me append hota hai (JavaScript ka `Map` dono ek saath karta hai); dobara dikhe kisaan ka sirf count badhta hai. Har subah `k`, order me kisaan, aur usi order me unke counts print karti hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo ek chhote register par Python version dekhte hain.

[[visual:order-dry-run]]

Register `9 4 9 2 4 9` hai. Kisaan 9 naya hai: `order = [9]`. Kisaan 4 naya hai: `[9, 4]`. 9 phir aata hai: count 2. Kisaan 2 naya hai: `[9, 4, 2]`. Phir 4 aur 9 phir aate hain. Output `3`, `9 4 2`, `3 2 1` hai. Sorted map `2 4 9` counts `1 2 3` ke saath print karta: sahi numbers galat order me.

Edge cases haath se:

- `n = 1`: `1`, number, `1`.
- Saare cans 1 kisaan ke: `1`, number, `n`.
- Saare kisaan alag: `n`, register khud, aur `n` ones.
- Ghatte order me aate kisaan: sorted-map version list ulti print karta hai.
- Wahi kisaanon wali 2 subah alag orders me: subah ke beech reset check karti hain.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests member numbers 1 se 6 use karte hain, to repeats aam hain aur pehle-can order aksar sorted nahi hota. Hamara reference har seed par brute force se match hua. Sorted-map version ne dono samples pass kiye aur hamare 33 me se 28 tests par fail hua.

**Time complexity:** hash map ke saath har subah O(`n`) expected, total O(sum of `n`). C version, jo sort karta hai, O(`n log n`) hai.

**Space complexity:** map aur list ke liye O(`n`).

Dilchasp observations:

- **2 kaam, 2 structures.** Map "kitne?" ka jawab deta hai, list "kis order me?" ka. 1 container se dono karwane ki koshish me hi jaal hai.
- **Insertion order container ki property hai, data ki nahi.** Wahi ginne wala code `map`, `unordered_map`, `HashMap`, `LinkedHashMap`, `dict` aur `Map` ke saath alag output orders deta hai.
- **Samples sanyog se sorted ho sakte hain.** Jab expected output sorted dikhe, poocho ki statement ne sorted order maanga ya sample bas waisa ho gaya.

Aam galtiyan:

- Sorted map (`std::map`, `TreeMap`) ya hash map par chal kar print karna.
- Saada JavaScript object use karna, jo integer keys numeric order me list karta hai.
- Har kisaan ke liye poore scan se ginna, O(`n · k`).
- Subah ke beech map aur list reset na karna.
- Galat shape print karna: jodiyan alag lines par, `k` wali line nahi, ya count wali line kisaan wali line se alag order me.

**Is problem ka jaal: output ka order.** Statement kisaanon ko unke pehle can ke order me maangta hai. Sorted container unhe number se print karta hai, aur hash map bucket order me. Dono versions bilkul sahi ginte hain, aur sorted wala 1 dono samples bhi pass kar leta hai, kyunki wahan kisaan sanyog se badhte order me aate hain. Wo tab fail hote hain jaise hi bade 1 ke baad chhota number aata hai. Har submit se pehle statement me wo vaakya dhoondho jo output ka order tay karta hai, aur check karo ki tumhara print loop theek usi order wale structure par chalta hai. Phir aise input se test karo jahan zaroori order sorted nahi, jaise `9 7 5 3 1`.

Related problems: is chapter ka `exam-rank-list`, jahan output ka order phir ek rule se tay hai jise exactly follow karna hai, aur archetypes chapter ka `most-common-colour`, jo values isi tarah ginta hai lekin use order nahi chahiye.

Interview follow-ups:

- **Agar secretary kisaanon ko unke aakhri can ke order me chahe?** Register ko end se chalo, wahan pehli baar aane wale jodo, aur aakhir me wo list ulti karo.
- **Agar wo kisaanon ko cans ki ginti se sorted chahe, tie pehle can se tootein?** Pehle ki tarah gino aur pehli position record karo, phir `order` ko (count ghatta, pehli position badhti) se sort karo. Sirf count se stable sort bhi chalta hai, kyunki `order` pehle se pehle-can order me hai.
- **Agar register memory me rakhne ke liye bahut lamba ho aur stream ki tarah aaye?** Algorithm pehle se har can ek baar padhta hai aur sirf map aur list rakhta hai, to ye stream par bina badlav chalta hai.
- **Agar sirf wo kisaan print karne hon jo theek ek baar aaye, pehle-can order me?** Wahi pass use karo, phir `order` par chalo aur sirf wo `x` print karo jinka `cnt[x] = 1` ho.

**Revision card:** counts ke liye hash map, order ke liye list; kisaan ko uske pehle can par append karo, list par chal kar print karo. Sorted maps number se aur hash maps bucket order me print karte hain; Python `dict`, JavaScript `Map` aur Java `LinkedHashMap` insertion order rakhte hain. Har subah 3 lines, har subah reset, aur kabhi har kisaan ke liye poora scan nahi.

**Map print karne se pehle poocho ki statement kaun sa order chahta hai aur tumhara container kaun sa deta hai: agar alag hain, to apni list rakho.**
