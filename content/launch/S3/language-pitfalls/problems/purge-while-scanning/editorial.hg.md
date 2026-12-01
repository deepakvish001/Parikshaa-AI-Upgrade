## Samasya

**`n` photo scores aur ek limit `t` di hai. Album par left se right ek baar chalo aur har wo photo delete karo jiska score `t` se kam hai ya jo album me us pal theek pehle wali photo ke barabar hai; bachi photos ki ginti aur unke scores print karo.**

```
Input:
8 4
6 2 6 8 8 5 3 5

Output:
3
6 8 5
```

2 4 se kam hai, isliye wo jaata hai. Uske baad pehla 6 doosre 6 ke theek pehle khada hai, isliye doosra 6 copy hai aur wo bhi jaata hai. Doosra 8 pehle 8 ki copy hai. 3 4 se kam hai. Phir aakhri 5 rakhe hue 5 ke theek baad khada hai, isliye wo bhi jaata hai. Sirf 6, 8 aur 5 bachte hain.

## Samasya samjho

Seedha code par mat koodo. Statement me 1 phrase sab kuch tay karta hai: "album me us pal theek pehle wali photo, album jaisa us pal hai". Chalo statement dheere se padhte hain aur har fact nikaalte hain.

Statement ko hisson me todo:

- **Theek 1 pass hai, pehli photo se aakhri tak.** Har photo ko ek baar dekha jaata hai. Jis photo se hum aage nikal gaye, uspar kabhi wapas nahi jaate.
- **Photo 2 me se 1 wajah se jaati hai.** Uska score `t` se kam hai, ya uska score uske left padosi ke score ke barabar hai.
- **Left padosi album se liya jaata hai jaisa wo abhi hai, jaisa shuru me tha waisa nahi.** Jab ek photo delete hoti hai, to uske dono taraf ki 2 photos padosi ban jaati hain. Sample me doosre 6 ka original padosi 2 hai. Par 2 ek pal pehle delete ho chuka, isliye asli padosi pehla 6 hai.
- **Theek `t` score wali photo sharp hai.** Sirf `t` se strictly kam scores blurry hain.
- **Output me 2 lines hain.** Ginti `k`, phir `k` scores. Agar kuch nahi bacha, to doosri line shabd `NONE` hai.

Solution ka shape, use jaanne se pehle hi:

```
read n, t, scores -> 1 pass deciding keep or delete -> print the count and the album that is left
```

> **Note:** Ye chapter language traps ke baare me hai. Yahan logic jaan-boojh kar chhota hai. Lubhaane wale galat solutions logic par fail nahi hote. Wo isliye fail hote hain kyunki wo ek list se delete karte hain jabki usi list par chal rahe hote hain.

### Input ke baare me sawaal

- Kitni photos? **4 · 10^5 tak.** To ek O(n^2) idea lagbhag 8 · 10^10 steps tak ja sakta hai, jo 1 second ke liye bahut dheema hai.
- Scores kitne bade hain? **1 se 10^6 tak.** Har value aaraam se `int` me aati hai. Is problem me koi overflow trap nahi hai.
- Kya `t` har score se bada ho sakta hai? **Haan.** Tab har photo jaati hai aur hum `0` aur `NONE` print karte hain.

### Output ke baare me sawaal

- Agar album khaali ho jaaye to? **Pehli line me `0` aur doosri me `NONE` print karo.** Khaali doosri line galat jawab hogi.
- Kya rakhi photos apne original order me print hoti hain? **Haan.** Pass kabhi photo ko hilaata nahi. Wo sirf delete karta hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote albums haath se solve karte hain, aur dekhte hain ki hamare haath kya karte hain.

**Example 1:** `t = 4`, scores `6 2 6 8 8 5 3 5` → `6 8 5`.

**Kyun ye example?** Har rule dikhta hai. Ek low photo (2, 3), ek seedhi copy (doosra 8), aur 2 copies jo sirf tab padosi banti hain jab unke beech ki low photo delete hoti hai (doosra 6 aur aakhri 5).

**Example 2:** `t = 10`, scores `4 9 2 7` → `0` aur `NONE`.

**Kyun ye example?** Album khaali ho jaata hai. Ye special doosri line check karta hai. Ye ye bhi dikhata hai ki bilkul pehli photo bhi delete ho sakti hai.

**Example 3:** `t = 3`, scores `5 5 5 1 5 6` → `5 6`.

**Kyun ye example?** Copies ki ek chain. 2nd 5 1st ki copy hai. 3rd 5 ko album se compare kiya jaata hai jaisa wo abhi hai, jahan 2nd 5 pehle hi ja chuka hai, isliye uska padosi 1st 5 hai, aur wo bhi jaata hai. Phir 1 jaata hai, aur aakhri 5 bhi rakhe hue 5 ko chhoota hai.

Hamare haathon ne kya kiya? Jab hum ek photo par pahunche, uske left ki har photo ka faisla ho chuka tha. Kuch rakhi gayi, kuch hamesha ke liye delete ho gayi. Delete hui photos ab album me nahi hain. To "album jaisa hai usme theek pehle wali photo" hamesha **wo aakhri photo thi jo humne rakhi**. Humein original padosi kabhi nahi chahiye tha.

Observations:

- Pass ko hamesha sirf 1 pehle wali photo chahiye: aakhri rakhi hui.
- Delete hui photo kabhi wapas nahi aati aur phir kabhi maayne nahi rakhti.
- Agar abhi tak koi photo nahi rakhi, to current photo ka koi left padosi nahi hai, isliye sirf `t` wala rule use delete kar sakta hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Ye wahi karta hai jo statement kehta hai, ek asli list par.

```
album = the n scores
pos = 0
while pos < length of album:
    x = album[pos]
    if x < t or (pos > 0 and album[pos - 1] == x):
        delete album[pos]          # the next photo slides into pos, so pos stays
    else:
        pos = pos + 1
```

Delete wali branch dekho. `del album[pos]` ke baad, jo photo `pos + 1` par thi wo ab `pos` par hai. Isliye humein `pos` nahi badhaana. Hum sirf keep ke baad aage badhte hain. Poori problem ka dil yahi hai, aur brute force ise sahi karta hai.

Ye dheema kyun hai? Array list ke beech se delete karna uske baad ke har element ko 1 jagah left khiskaata hai. Agar lagbhag har photo aage se delete ho, to shifts milkar lagbhag `n^2 / 2` moves ban jaate hain. `n = 4 · 10^5` ke saath ye 8 · 10^10 hai. Brute force ko hum sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Observation kehta hai: aakhri rakhi photo se compare karo. To hum delete karte hi nahi. Hum bachne wali photos ki nayi list banaate hain.

```
kept = empty list
for each score x, from left to right:
    if x < t:                          the photo is blurry, skip it
    else if kept is not empty and last of kept == x:   a copy, skip it
    else:                              append x to kept
print length of kept, then kept (or NONE)
```

Ye sahi kyun hai? Us album ke baare me socho jiski baat statement karta hai. Jis pal hum photo `x` par pahunchte hain, uske left ki jo photos abhi bhi album me hain, wo theek wahi photos hain jo humne `kept` me append ki, usi order me. To album me `x` se theek pehle wali photo `kept` ka aakhri element hai. Phir dono rules statement se shabd-ba-shabd milte hain. `x` ke right ki photos abhi chhui nahi gayi, isliye wo dono tasveeron me same hain. Pass par induction se, `kept` har step par album hai, aur end me wahi jawab hai. Har photo O(1) leti hai, isliye pass O(n) hai.

Ab wo hissa jiske baare me ye chapter sach me hai. Bahut log nayi list nahi banaate. Wo usi list se delete karte hain jis par chal rahe hain. Ye sahi tarah se kiya ja sakta hai, par har language me ek trap hai.

**Java trap: for-each ke andar `remove`.** Ye raha lubhaane wala galat mod. Ek Java programmer scores ko `ArrayList<Integer>` me padhta hai aur pass ko for-each loop se likhta hai:

```
int i = 0, last = -1;
for (int x : album) {
    if (x < t || x == last) album.remove(i);
    else { last = x; i++; }
}
```

Logic `last` ko bhi track karta hai, aakhri rakhi photo, aur `i` ko album ke saath kadam me rakhta hai. Dekhne me dhyaan se likha lagta hai. **Lekin ye galat jawab deta hai!** Asal me ye koi jawab deta hi nahi. Sample 1 par ye isse ruk jaata hai:

```
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1095)
```

List par for-each loop ek chhupa hua `Iterator` use karta hai. List badlaavon ka ek counter rakhti hai, aur iterator shuru me dekhi value yaad rakhta hai. `album.remove(i)` ke baad counters alag ho jaate hain, isliye `next()` ki agli call throw karti hai. Judge runtime error report karta hai.

Ye aur ajeeb hota hai. Album `2 7 7 7` aur `t = 1` par, pehla delete 2nd last photo par padta hai. Chhupa iterator phir `hasNext()` check karta hai, jo apni position ko nayi, chhoti size se compare karta hai. Dono barabar hain, isliye loop bas khatam ho jaata hai, bina exception ke. Aakhri 7 ko kabhi dekha hi nahi jaata. Program ne `2 7 7` print kiya, jabki sahi jawab `2 7` hai. To wahi bug crash bhi kar sakta hai aur chupchaap skip bhi, is par depend karta hai ki pehla delete kahan padta hai. Hamare tests me dono cases hain.

Safe Java forms: explicit `Iterator` ke saath `it.remove()`, jo iterator ka apna counter update karta hai; `album.removeIf(...)`, jab rule sirf element par depend karta ho; ya, jaise hamare reference me, nayi list ya array.

> **Note:** `removeIf` is problem me seedha fit nahi hota. Uska test ek baar me 1 element dekhta hai, aur hamare copy rule ko aakhri rakha element chahiye. Lambda ke bahar ek variable ke saath tum ise phir bhi use kar sakte ho, par saadi nayi list zyada saaf hai aur utni hi tez.

**Index trap: delete ke baad `i++`.** Jo Java programmer for-each ke baare me jaanta hai, wo index loop par chala jaata hai:

```
for (int i = 0; i < album.size(); i++) {
    int x = album.get(i);
    if (x < t || (i > 0 && album.get(i - 1) == x)) album.remove(i);
}
```

Ab koi exception nahi hai. Par `album.remove(i)` ke baad agli photo position `i` me khisak jaati hai, aur loop phir bhi `i++` karta hai. To us photo ko kabhi check nahi kiya jaata. Sample 1 par 2 hatta hai, doosra 6 uski jagah khisakta hai aur skip ho jaata hai, aur program `6 6 8 5 5` print karta hai. Galat jawab. Fix brute force ka rule hai: sirf keep ke baad aage badho.

**C++ trap: `erase` uski return value use kiye bina.** C++ me wahi idea iterators se likha jaata hai:

```
for (auto it = v.begin(); it != v.end(); ++it)
    if (*it < t || (it != v.begin() && *prev(it) == *it)) v.erase(it);
```

`v.erase(it)` ke baad iterator `it` invalid hai. Use dobara use karna, `++it` ke liye bhi, undefined behaviour hai. Hamari machine par GCC ke saath, vector iterator sanyog se usi address par rehta hai, jahan ab agli photo hai, aur `++it` us par se koodta hai. Sample 1 ne `6 6 8 5 5` print kiya, Java index loop wala hi galat album. Doosre compiler par, ya `list` ya `set` ke liye, ye crash bhi kar sakta hai. Undefined version jo karta hai us par kabhi bharosa mat karo.

Rule ye hai: `erase` erase hue element ke baad wale element ka iterator return karta hai. To `it = v.erase(it);` likho aur usi step me `++it` **mat** karo:

```
for (auto it = v.begin(); it != v.end(); ) {
    if (bad) it = v.erase(it);
    else ++it;
}
```

`map` aur `set` bhi yahi rule follow karte hain: `it = m.erase(it)` key order me agla element deta hai.

> **Note:** Bugs ka yahi parivaar tab dikhta hai jab tum loop karte hue add karte ho. Ek `push_back` vector ke poore buffer ko ek bade block me le ja sakta hai, aur phir uske andar ka har iterator, pointer aur reference invalid hai. Java me for-each ke andar add karna bhi `ConcurrentModificationException` throw karta hai. Jab list badh sakti ho, to index se loop karo aur har step size dobara padho.

**Cost trap: sahi, par bahut dheema.** `it = v.erase(it)` wala loop sahi hai. Hamare tests phir bhi use time limit exceeded dete hain. Vector par har `erase` poori tail ko 1 jagah left khiskaata hai. Jab saari 400000 photos aage se delete hoti hain, to ye lagbhag 8 · 10^10 moves hain. Hamari machine par isne 1 s ki limit ke saamne 6.2 s liye. Java ka `ArrayList.remove` aur Python ka `del` bhi aise hi khiskaate hain. Vector ke liye tez tareeke hain nayi vector, jaise hamare reference me, ya `remove_if` ke saath erase-remove idiom, jo har rakhe element ko zyada se zyada ek baar move karta hai.

**Python aur JavaScript.** Dono reference versions `append` ya `push` se nayi list banaate hain. Python list se remove karna jab ek `for` loop us par chal raha ho, koi error raise nahi karta. Ye har remove ke baad wale element ko chupchaap skip karta hai, Java index loop ki tarah. To aadat har language me same hai: jis list par chal rahe ho use mat badlo.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya hum aakhri **rakhi** photo se compare karte hain, original padosi `a[i - 1]` se nahi?
- Kya test `x < t` hai, taaki `t` ke barabar score rahe?
- Jab abhi tak kuch nahi rakha, kya hum copy test skip karte hain?
- Kya album khaali hone par doosri line `NONE` hai?
- Kya jis list par chal rahe hain us par koi `remove` ya `erase` nahi hai?

[[code-tabs]]

C++ code har score padhta hai aur ya to use gone me ginta hai ya `kept.push_back(x)` karta hai. `kept.back()` theek pehle wali photo hai. Java code yahi `int` array aur `size` counter ke saath karta hai, isliye koi `Integer` objects nahi aur list me koi badlaav bilkul nahi. Python version module-level list `kept` me append karta hai. Har version poora output 1 string me banaata hai aur ek baar print karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur album ko badhte dekhte hain.

[[visual:burst-dry-run]]

Photo 1 ka score 6 hai. Abhi kuch rakha nahi, aur 6 4 se kam nahi, isliye ye rehti hai. Photo 2 ka score 2 hai, 4 se kam: delete. Photo 3 ka score 6 hai. Aakhri rakhi photo 6 hai, isliye ye copy hai: delete. Photo 4 ka score 8 hai aur ye rehti hai. Photo 5 ka score 8 hai, rakhe 8 ki copy: delete. Photo 6 ka score 5 hai aur ye rehti hai. Photo 7 ka score 3 hai, 4 se kam: delete. Photo 8 ka score 5 hai, aur aakhri rakhi photo 5 hai: delete. Bacha album `6 8 5` hai, isliye hum `3` aur `6 8 5` print karte hain.

Ab usi input par galat ideas compare karo. Original padosi `a[i - 1]` se compare karna photo 3 ko rakh lega, kyunki uska original padosi 2 hai. Isi wajah se ye photo 8 ko bhi rakh lega. Isse `6 6 8 5 5` milta hai, skip karne wale loops jaisa hi, ek alag raaste se.

**Time complexity:** O(n). Har photo ek baar padhi jaati hai, aur har step 1 comparison aur zyada se zyada 1 `push_back` hai.

**Space complexity:** rakhi list ke liye O(n). Input bhi ek baar memory me padha jaata hai.

Dilchasp observations:

- **"Jaisa abhi hai" ka matlab hai "aakhri rakha hua".** 1 pass filter me left ka sab kuch pehle hi final hai. Isse in-place delete ek saade append me badal jaata hai.
- **Bug position ke saath apna roop badalta hai.** Java me for-each ke andar `remove` zyaadatar cases me throw karta hai, par jab pehla delete 2nd last element par padta hai to loop chupchaap khatam ho jaata hai aur aakhri ko skip karta hai.
- **Undefined ka matlab "meri machine par chal gaya" nahi hai.** Reassign kiye bina C++ `erase` ne GCC ke saath sanyog se 1 element skip kiya. Alag container ya compiler crash kar sakta hai.
- **Sahi aur tez 2 alag checks hain.** `it = v.erase(it)` logic theek karta hai par har vector erase ka O(n) shift rakhta hai.

Humne ise kaise test kiya:

- Brute force, jo statement ki tarah hi in place delete karta hai, ne har chhota test check kiya.
- Samples 1 aur 3 me aisi copies hain jo sirf ek delete ke baad padosi banti hain, isliye `a[i - 1]` se compare karna fail hota hai.
- Har sample album me jaldi delete karta hai, isliye Java for-each version turant throw karta hai.
- 1 edge test pehle 2nd last photo delete karta hai, jo chupchaap skip wala case hai.
- Anti tests 400000 ya 300000 photos me se lagbhag har photo aage se delete karte hain, jo kisi bhi delete-in-place loop ke liye bahut dheema hai.
- Kai tests sab kuch delete karte hain, isliye `NONE` line check hoti hai, aur 1 bada test kuch bhi delete nahi karta.

Aam galtiyan:

- Java for-each loop ke andar `list.remove` bulaana.
- Delete ke theek baad `i++` (ya `++it`) karna.
- `v.erase(it)` bulaana aur phir purana `it` use karna.
- Aakhri rakhi photo ki jagah original padosi se compare karna.
- `<` ki jagah `<=` use karna, jo theek `t` score wali photos delete kar deta hai.
- `NONE` ki jagah khaali line print karna.

Is chapter ki related problems: `cascade-cleanup-stream` (poora subtree band karna, bina kisi set ko loop ke dauraan badle) aur `lookup-without-insert` (ek container jo badal jaata hai jab tum sirf use padhna chahte the).

Interview follow-ups:

- **Agar album ko in place, O(1) extra memory ke saath saaf karna ho to?** Usi array par 2 indices use karo. `w` likhne ki agli jagah hai. Left se right har `r` ke liye, `a[r]` rakho agar wo kam se kam `t` hai aur (`w == 0` ya `a[w - 1] != a[r]`), aur phir use `a[w]` me likho aur `w++` karo. End me pehle `w` elements album hain. Har element zyada se zyada ek baar move hota hai, isliye ye O(n) hai. C++ me tum `v.resize(w)` se khatam kar sakte ho.
- **Agar copy rule pichhli ki jagah agli photo se compare kare to?** Right se left chalo aur right ki aakhri rakhi photo se compare karo. Wahi idea doosri disha me kaam karta hai.
- **Agar album `std::list` ya Java `LinkedList` ho to?** Tab node par khade hone ke baad delete O(1) hai, isliye `it = lst.erase(it)` ya `iterator.remove()` tez hai. Iterator ke rules nahi badalte.

**Revision card:** 1 pass filter me, "list jaisi hai usme theek pehle wala element" wo aakhri element hai jo tumne rakha, isliye rakhe elements nayi list me append karo. Agar in place delete karte ho: Java `it.remove()` ya `removeIf` use kare, for-each ke andar kabhi `list.remove` nahi; C++ `it = v.erase(it)` use kare, us step me `++it` ke bina; index loop sirf keep ke baad aage badhe. Vector erase tail ko khiskaata hai, isliye bahut saare erases O(n^2) hain.

**Jis list par chal rahe ho use kabhi mat badlo: bachne walon ko nayi list me rakho, aur aakhri rakhe hue se compare karo.**
