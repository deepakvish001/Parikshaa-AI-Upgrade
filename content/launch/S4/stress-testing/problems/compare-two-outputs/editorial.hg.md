## Samasya

**`T` tests me se har ek ke liye tumhe wo lines milti hain jo ek brute ne print ki aur wo lines jo ek tez program ne print ki. 2 lines match karti hain agar ant ke spaces hataane ke baad wo barabar hon. Agar har test match kare to `ALL MATCH` print karo; warna pehla test, pehla line number jahan outputs alag hain, aur dono lines print karo (ya jis taraf aisi line nahi hai uske liye `missing`).**

```
Input:
2
1
NO
1
NO
2
5
10
3
5
10
15

Output:
DIFF test 2 line 3
brute: missing
fast: [15]
```

Test 1 `NO` ke saamne `NO` hai: match. Test 2 me brute ne 2 lines print ki aur tez program ne 3. Lines 1 aur 2 match karti hain, aur line 3 par sirf tez program ke paas kuch hai. To pehla farak test 2, line 3 hai.

## Samasya samjho

Ye stress test ka sabse chhota hissa hai, aur wahi jo log 30 second me likhte hain aur galat kar dete hain. Stress test 2 programs ko same input par chalata hai aur poochta hai: **kya dono ne same cheez print ki?** Agar compare step bahut dheela hai, to ek asli bug nikal jaata hai aur tum galat program par bharosa kar lete ho. Agar bahut sakht hai, to tum aise "farak" ke peeche bhaagte ho jinhe judge kabhi nahi ginta.

Isliye statement "same" ko bilkul theek define karta hai, aur hamara kaam us definition ko akshar-akshar follow karna hai:

- **Line ke ant ke spaces ignore hote hain.** Zyadatar judges aisa karte hain, kyunki jo program `3` ki jagah `3 ` print kare wo galat nahi hai.
- **Baaki sab ginta hai.** Shuru ke spaces, beech ke spaces, bade aur chhote letters, `5` ke saamne `05`: sab alag.
- **Khaali line ek asli line hai.** Wo sirf spaces wali line se match karti hai (ant ke spaces hataane ke baad dono khaali ho jaati hain). Par wo us line se **match nahi** karti jo hai hi nahi.
- **Lines ki ginti ginti hai.** 2 outputs tabhi match karte hain jab unme lines ki ginti same ho aur har jodi match kare.

Solution ka aakaar:

```
for each test: walk j = 1 .. max(a, b): side A line j (or "missing"), side B line j (or "missing") -> first j where they differ
no test differs -> ALL MATCH
```

> **Note:** Compare likhne se pehle niyam 1 sentence me bolo, missing line ke saath kya hota hai wo bhi. "Ant ke spaces kaatne ke baad lines barabar hain, aur missing line kisi ke barabar nahi" ek aisa niyam hai jise code kar sakte ho. "Whitespace ignore karo" nahi hai: wo nahi batata kaunsa whitespace.

### Input ke baare me sawaal

- Kitne tests? **1 se 100 tak.**
- Har output me kitni lines? **0 se 1000 tak,** aur kul milakar zyada se zyada `10^4`. 0 lines wala output allowed hai.
- Line me kya hai? **0 se 60 characters,** spaces aur printable symbols. Line khaali ho sakti hai, spaces se shuru ho sakti hai aur spaces par khatam ho sakti hai.
- Kya line number jaisi dikh sakti hai? **Haan,** aur wo ginti jaisi bhi dikh sakti hai. Isliye humein **position** se padhna hai: ginti `a` ke baad agli `a` lines output ki hain, chahe wo kaisi bhi dikhein.

### Output ke baare me sawaal

- Line kaise print hoti hai? **Square brackets ke andar, ant ke spaces hata kar.** To khaali line `[]` hai, aur shuru ke spaces wali line unhe dikhati hai: `[  5]`.
- Agar kisi taraf line `j` nahi hai? **Shabd `missing`, bina brackets.** Isse wo line jiska text shabd "missing" hai (print hoti hai `[missing]`) us line se alag rehti hai jo hai hi nahi.
- Kya farak ke baad aage ke tests dekhte hain? **Nahi.** Pehla test jo alag hai, uski pehli line, phir ruk jao.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** test 1 me `3`, `10 20 30`, `OK` ke saamne `3`, `10 20 30   `, `OK`; test 2 me `YES`, `2 1` ke saamne `YES  `, `2 1` → `ALL MATCH`.

**Kyun ye example?** Sirf farak lines ke ant ke spaces hain, jinhe niyam ignore karta hai. Jo compare ant ke spaces nahi kaatta wo yahan ek aisa farak report karta hai jise koi judge nahi ginta.

**Example 2:** upar wala sample → `DIFF test 2 line 3`, `brute: missing`, `fast: [15]`.

**Kyun ye example?** Outputs sirf lines ki ginti me alag hain. Pehla farak ek aise line number par hai jo sirf 1 taraf maujood hai.

**Example 3:** 1 test, `5` ke saamne `  5` → `DIFF test 1 line 1`, `brute: [5]`, `fast: [  5]`.

**Kyun ye example?** Farak **shuru** ke 2 spaces hain. Ye samples me nahi hai, aur theek wahi case hai jahan ek popular shortcut fail hota hai.

Example 2 ko shuru se chalao, line by line:

- Test 1: `a = 1`, `b = 1`. Line 1: `NO` aur `NO`. Match. Test 1 match karta hai.
- Test 2: `a = 2`, `b = 3`. Hum `j = 1, 2, 3` chalte hain.
- `j = 1`: `5` aur `5`. Match.
- `j = 2`: `10` aur `10`. Match.
- `j = 3`: brute me line 3 nahi hai; tez program me `15` hai. **Alag.** `DIFF test 2 line 3`, `brute: missing`, `fast: [15]` print karo, aur ruk jao.

Observations:

- **Humein `max(a, b)` kadam chahiye,** `min(a, b)` nahi: farak un lines me ho sakta hai jo sirf 1 taraf hain.
- **"Missing" ki apni alag value honi chahiye.** Python me `None`, Java me `null`, C++ me ek alag `bool`.
- **Ant ke spaces hataana 1 chhota function hai,** dono taraf use hota hai.
- **Padhna lines se hona chahiye,** kyunki `cin >> word` ya `split()` khaali lines aur spaces kho dega.

### Brute force

Seedha tareeka same length ki 2 lists banata hai aur saare farak dekhta hai:

```
for each test:
    A = cleaned brute lines, B = cleaned fast lines   (cleaned = end spaces removed)
    pad the shorter list with MISSING until both have max(a, b) items
    D = every j where A[j] != B[j]
    if D is not empty: print test, D[0] + 1, A[D[0]], B[D[0]]; stop
print ALL MATCH
```

Ye saaf taur par sahi hai: bharne ke baad "2 outputs `j` par alag hain" theek "`A[j] != B[j]`" hai, aur `MISSING` kabhi kisi asli string ke barabar nahi hota. Ye thoda extra kaam karta hai (saare farak dhoondhta hai, sirf pehla nahi), aur phir bhi yahan tez hai: zyada se zyada 60 characters ki `10^4` lines, kul lagbhag 6 · 10^5 character comparisons. To is problem me brute aur optimal ka kharcha same hai; brute ki keemat ye hai ki wo **alag tareeke se likha gaya** hai, to in 2 me same bug hone ki sambhavna kam hai. Stress test ko theek yahi chahiye.

### Lalchane wale shortcuts, aur samples unhe kyun nahi pakadte

Yahan 3 compares hain jo log sach me likhte hain. Ye 3 compares saare 3 samples paas karte hain.

**Shortcut 1: sirf lines ki ginti compare karo.** "Agar dono ne same number of lines print ki, to content shayad theek hai, aur aksar ginti hi toot ti hai." Samples par ye chalta hai: sample 1 me ginti barabar hai aur match hai, aur samples 2 aur 3 me ginti alag hai aur pehla farak line `min(a, b) + 1` par hai. **Par ye galat jawab deta hai!** 1 line `7` ke saamne 1 line `8` ke liye ye `ALL MATCH` print karta hai. Jo compare kabhi content dekhe hi nahi wo lagbhag har galat jawab ko sahi bata dega, jo uske kaam ka ulta hai.

**Shortcut 2: missing line ko khaali line maano.** Code me ye bahut natural hai: `string y = j < b ? fast[j] : "";`. Samples par chalta hai, kyunki unki missing lines `15` aur `1 1` se compare hoti, jo khaali nahi hain. **Par ye bhi galat jawab deta hai!** Agar tez program 1 extra khaali line print kare, to compare `""` ke saamne `""` dekhta hai aur `ALL MATCH` kehta hai. Kai judges aakhri khaali line ko nuksaan-rahit maante hain, par hamara niyam kehta hai ki lines ki ginti ginti hai, aur tez program ne sach me kuch aur print kiya.

**Shortcut 3: `trim()` (ya `strip()`) use karo.** "Mujhe spaces ignore karne hain, `trim()` spaces ignore karta hai." Samples par chalta hai: unme koi line space se shuru nahi hoti. **Par ye shuru ke spaces bhi hata deta hai.** `5` ke saamne `  5` ban jaata hai `5` ke saamne `5`, ek match, jabki niyam kehta hai shuru ke spaces ginte hain. Aur jab outputs sach me alag hon, to ye lines ko bina shuru ke spaces ke print karta hai, to print hui lines bhi galat hoti hain.

> **Note:** Java ka `trim()` aur Python ka `strip()` **dono** siron se spaces hataate hain. "Sirf ant ke spaces" ke liye Python me `rstrip(" ")` chahiye, ya C++ aur Java me ek chhota loop jo peeche se spaces nikaale.

### Stress test ise kaise pakadta hai

Hum compare ko hi stress kar sakte hain. Brute upar wala "bharo aur print hue roop compare karo" idea hai; tez wala wo shortcut hai jis par shak hai. Generator 0 se 2 lines ke 2 outputs ek aisi chhoti pool se banata hai jinki lines aasaani se confuse hoti hain: `""`, `" "`, `"5"`, `" 5"`, `"5 "` aur `"6"`. Chhoti pools chhote counterexamples dhoondhti hain.

Ye raha C++ me loop, shortcut 3 (`trim` dono siron par) test karte hue. Brute ek accha trick use karta hai: wo **print hue roop**, `[...]` ya `missing`, compare karta hai, to missing line aur khaali line kabhi barabar nahi dikh sakti.

```cpp
#include <bits/stdc++.h>
using namespace std;

string cut(string s) {  // remove the spaces at the end only
    while (!s.empty() && s.back() == ' ') s.pop_back();
    return s;
}
string side(const vector<string>& v, size_t j) { return j < v.size() ? "[" + cut(v[j]) + "]" : "missing"; }

string brute(const vector<string>& x, const vector<string>& y) {
    for (size_t j = 0; j < max(x.size(), y.size()); j++)
        if (side(x, j) != side(y, j)) return "line " + to_string(j + 1) + ": " + side(x, j) + " " + side(y, j);
    return "ALL MATCH";
}

string trimBoth(string s) {  // the idea we doubt: trim() at both ends
    size_t i = s.find_first_not_of(' ');
    return i == string::npos ? "" : cut(s.substr(i));
}
string fast(const vector<string>& x, const vector<string>& y) {
    for (size_t j = 0; j < max(x.size(), y.size()); j++) {
        string a = j < x.size() ? "[" + trimBoth(x[j]) + "]" : "missing";
        string b = j < y.size() ? "[" + trimBoth(y[j]) + "]" : "missing";
        if (a != b) return "line " + to_string(j + 1) + ": " + a + " " + b;
    }
    return "ALL MATCH";
}

int main() {
    const vector<string> pool = {"", " ", "5", " 5", "5 ", "6"};
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        vector<string> x(rng() % 3), y(rng() % 3);  // 0 to 2 lines each
        for (auto& s : x) s = pool[rng() % pool.size()];
        for (auto& s : y) s = pool[rng() % pool.size()];
        string want = brute(x, y), got = fast(x, y);
        if (want != got) {
            printf("seed %d\n%zu\n", seed, x.size());
            for (auto& s : x) printf("%s|\n", s.c_str());  // | shows where each line ends
            printf("%zu\n", y.size());
            for (auto& s : y) printf("%s|\n", s.c_str());
            printf("brute: %s\nfast:  %s\n", want.c_str(), got.c_str());
            return 0;
        }
    }
    puts("no difference found");
}
```

Wahi Java me, jahan shak wala idea asli `String.trim()` hai:

```java
import java.util.*;

public class Stress {
    static String cut(String s) {  // remove the spaces at the end only
        int e = s.length();
        while (e > 0 && s.charAt(e - 1) == ' ') e--;
        return s.substring(0, e);
    }
    static String side(String[] v, int j) { return j < v.length ? "[" + cut(v[j]) + "]" : "missing"; }

    static String brute(String[] x, String[] y) {
        for (int j = 0; j < Math.max(x.length, y.length); j++)
            if (!side(x, j).equals(side(y, j))) return "line " + (j + 1) + ": " + side(x, j) + " " + side(y, j);
        return "ALL MATCH";
    }

    static String fast(String[] x, String[] y) {  // the idea we doubt: trim() at both ends
        for (int j = 0; j < Math.max(x.length, y.length); j++) {
            String a = j < x.length ? "[" + x[j].trim() + "]" : "missing";
            String b = j < y.length ? "[" + y[j].trim() + "]" : "missing";
            if (!a.equals(b)) return "line " + (j + 1) + ": " + a + " " + b;
        }
        return "ALL MATCH";
    }

    public static void main(String[] args) {
        String[] pool = {"", " ", "5", " 5", "5 ", "6"};
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            String[] x = new String[rng.nextInt(3)], y = new String[rng.nextInt(3)];
            for (int i = 0; i < x.length; i++) x[i] = pool[rng.nextInt(pool.length)];
            for (int i = 0; i < y.length; i++) y[i] = pool[rng.nextInt(pool.length)];
            String want = brute(x, y), got = fast(x, y);
            if (!want.equals(got)) {
                System.out.println("seed " + seed + ": " + Arrays.toString(x) + " vs " + Arrays.toString(y));
                System.out.println("brute: " + want + "\nfast:  " + got);
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

C++ loop seed 3 par rukta hai: 1 line `" "` ke saamne 2 lines `" 5"` aur `"5 "`. Brute kehta hai line 1 alag hai, `[]` ke saamne `[ 5]`; tez wala kehta hai `[]` ke saamne `[5]`. Java loop seed 7 par rukta hai: `" 5"` ke saamne `"5 "`, `"5 "`, jahan tez wala line number bhi galat batata hai. Har line ke baad `|` print karne se spaces dikhne lagte hain; uske bina tum 2 aisi lines ko ghoorte rahoge jo ek jaisi dikhti hain.

Ab **shrink** karo: ek line hatao, ya ek line ko chhoti line se badlo, aur badlaav tab rakho jab brute aur tez abhi bhi alag hon. 3 shortcuts in sabse chhote fail hone wale tests par pahunchte hain:

- **Sirf ginti:** `1` / `7` ke saamne `1` / `8`. Brute: line 1, `[7]` ke saamne `[8]`. Shortcut: `ALL MATCH`.
- **Missing ko khaali maanna:** `0` lines ke saamne `1` / (ek khaali line). Brute: line 1, `missing` ke saamne `[]`. Shortcut: `ALL MATCH`.
- **`trim()`:** `1` / `5` ke saamne `1` / ` 5`. Brute: line 1, `[5]` ke saamne `[ 5]`. Shortcut: `ALL MATCH`.

Har ek 1 ya 2 lines lamba hai, aur har ek bina kisi explanation ke apna bug dikha deta hai.

### Optimal

Brute pehle se linear hai, to "optimal" wahi idea hai bina bharne ke: `j` ko `max(a, b)` tak chalao aur pehle farak par ruko. Zaroori hissa speed nahi, balki **"barabar" ki ek exact definition** hai:

```
x = (j < a) ? clean(brute[j]) : MISSING
y = (j < b) ? clean(fast[j])  : MISSING
if x != y: this is the first difference
```

jahan `clean` ant se sirf `' '` characters hataata hai.

**Ye sahi kyun hai?** Ek fixed test ke liye outputs theek tab match karte hain jab `a = b` ho aur har `clean(brute[j]) = clean(fast[j])`. Agar `a ≠ b`, to `j = min(a, b)` (0-based) par ek taraf `MISSING` hai aur doosri taraf ek string, to loop wahan ya usse pehle farak paata hai. Agar `a = b`, to loop har jodi compare karta hai. To loop farak tabhi aur sirf tabhi paata hai jab outputs match nahi karte, aur kyunki wo `j` ko upar ki taraf aur tests ko kram se chalata hai, jo pehla farak milta hai wo pehla test aur pehli line hai.

**C++: lines se padho, "line hai" ke liye `bool`.**

```cpp
for (int j = 0; j < max(a, b); j++) {
    bool hx = j < a, hy = j < b;
    string x = hx ? clean(brute[j]) : "", y = hy ? clean(fast[j]) : "";
    if (hx != hy || x != y) {
        cout << "DIFF test " << t << " line " << j + 1 << "\n";
        cout << "brute: " << show(hx, x) << "\n" << "fast: " << show(hy, y) << "\n";
        return 0;
    }
}
```

Condition `hx != hy` wahi hai jo shortcut 2 bhool gaya: 1 taraf line hona aur doosri taraf na hona ek farak hai, text kuch bhi ho.

**Java: "line nahi" ke liye `null`.**

```java
for (int j = 0; j < Math.max(a, b); j++) {
    String x = j < a ? clean(brute[j]) : null;
    String y = j < b ? clean(fast[j]) : null;
    if (!Objects.equals(x, y)) {
        System.out.print("DIFF test " + t + " line " + (j + 1) + "\nbrute: " + show(x) + "\nfast: " + show(y) + "\n");
        return;
    }
}
```

`Objects.equals` `null` ko safely sambhaalta hai: `null` sirf `null` ke barabar hai, kabhi `""` ke nahi.

## Code likho

Pehle sanity checks:

- Kya tum `getline` / `readLine` / `split("\n")` se padhte ho, kabhi word by word nahi?
- Kya ginti wali line poori line ki tarah padhi jaati hai, taaki agli `a` lines theek output hon?
- Kya `clean` sirf spaces hataata hai, aur sirf ant se?
- Kya loop `max(a, b)` tak jaata hai, "missing" ko apni alag value ki tarah rakh kar?
- Kya lines `[` `]` ke andar print hoti hain, saaf karne ke baad, aur `missing` bina brackets?
- Kya tum pehle farak ke baad ruk jaate ho?

Padhne ka 1 jaal apna alag paragraph deserve karta hai. C++ me counts ko `cin >> a` se aur lines ko `getline` se padhna lalchata hai. Par `cin >> a` number ke baad wali newline se **pehle** ruk jaata hai, to agla `getline` us line ka bacha hissa lauta deta hai, ek khaali string, aur har output 1 line khisak jaata hai. Fix hai har line, counts bhi, `getline` se padhna aur ginti ko `stoi` se badalna, jaise reference karta hai. Java me bhi yahi jaal hai agar tum `Scanner` ka `nextInt()` aur `nextLine()` milaate ho. Python ka `split("\n")` aur JavaScript ka `split("\n")` isse bachte hain, par yaad rakho ki text newline par khatam hota hai, to list ke ant me 1 khaali item hai; position se padhna, jaise hum karte hain, use kabhi dekhta hi nahi.

[[code-tabs]]

Saare 5 programs input line by line padhte hain aur saaf ki hui lines ko missing line ke alag marker ke saath compare karte hain. Java yahan `In` class ki jagah seedha `BufferedReader` use karta hai, kyunki input lines hai, numbers nahi. C program har line ko 128 characters ke buffer me rakhta hai, jo 60 characters aur newline ke liye kaafi hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain, jahan har farak sirf ant ke spaces hai.

[[visual:compare-dry-run]]

Test 1 me line `10 20 30   ` apne 3 ant ke spaces kho deti hai aur `10 20 30` se match karti hai. Test 2 me `YES  ` ban jaata hai `YES`. Koi line alag nahi, to `ALL MATCH` print hota hai.

**Time complexity:** O(kul characters), zyada se zyada lagbhag 6 · 10^5 character kadam, kyunki 60 characters ki zyada se zyada `10^4` lines hain.

**Space complexity:** 2 lists of lines ke liye O(1 test ke characters); C version fixed buffers rakhta hai.

Dilchasp observations:

- **Compare ek definition hai, andaaza nahi.** Theek batao kaunse spaces ignore hote hain aur missing line kya hai.
- **Missing khaali nahi hai.** Ek alag marker rakho, `None`, `null` ya ek `bool`.
- **"Ant ke spaces" ke liye `trim()` bahut zyada hai.** `rstrip(" ")` ya peeche se loop use karo.
- **Dikhne wali seemaaon ke saath print karo.** Brackets, ya ant me `|`, na dikhne wale spaces ko dikhne laayak bana dete hain.
- **Stress ke tools ko bhi stress karo.** Toota hua compare har agle stress test ko jhootha bana deta hai.

Humne kaise test kiya:

- Brute, jo dono lists bharta hai aur print hue roop compare karta hai, ne har chhota test check kiya.
- Barabar ginti aur alag text wale tests "sirf ginti" ko pakadte hain.
- Jahan 1 taraf ek extra khaali line ya spaces ki line hai, wo tests "missing ko khaali maanna" ko pakadte hain.
- Jahan line sirf shuru ke spaces se alag hai, wo tests `trim()` ko pakadte hain.
- Har jagah ant ke spaces wale tests check karte hain ki ant ke spaces sach me ignore hote hain.
- `missing`, `[1]` aur `05` jaisi lines check karti hain ki output ka roop aur text compare exact hain.

Aam galtiyan:

- Sirf lines ki ginti compare karna.
- Missing line ko `""` maanna.
- Sirf ant ke spaces hataane ki jagah `trim()` / `strip()` use karna.
- `cin >>` ya `split()` se padhna, jo khaali lines aur spaces kho deta hai.
- `min(a, b)` par rukna aur extra lines chhod dena.
- Sirf pehle test ki jagah har test ka pehla farak print karna.

Is chapter ke related problems: `coin-greedy-counterexample` (jahan poora stress loop ek galat bound pakadta hai), `floor-and-ceil-mean` (ek bug jo negative inputs tak chhupa rehta hai), aur `seeded-generator-stats` (stress test ka generator wala hissa).

Interview follow-ups:

- **Agar numbers me chhoti galti ho sakti ho, jaise `1e-6`?** Tab token by token compare karo, aur jo tokens numbers hain unke liye `|x - y| ≤ 1e-6` (ya relative error) maan lo. Judge ka "float checker" yahi karta hai.
- **Agar lines ka koi bhi kram maana jaaye?** Saaf ki hui lines ki dono lists sort karo aur compare karo; kahan alag hain ye batane ke liye sorted lists compare karo.
- **Agar outputs bahut bade hon aur memory me na aayein?** Dono files ek saath stream karo, har ek se 1 line, aur sirf line number rakho.
- **Agar aakhri khaali line bhi ignore karni ho?** Pehle dono lists ke ant se khaali lines hatao, phir compare karo. Ye niyam zor se bolo, kyunki ye shortcut 2 wale test ka jawab badal deta hai.

**Revision card:** lines se padho; `clean` = sirf ant ke spaces hatao; `j` ko `max(a, b)` tak chalao; missing apni alag value hai; pehla test, pehli line; `[line]` ya `missing` print karo.

**Stress test utna hi imaandaar hai jitna uska compare: "barabar" ko 1 exact sentence me define karo, "missing" ko "khaali" se alag rakho, aur compare ko khud chhoti confusing lines se test karo.**
