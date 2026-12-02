## Samasya

**Token values `1 = c[1] < c[2] < ... < c[m]` diye hain. Sabse chhota amount `x` dhoondho jiske liye niyam "sabse bada fit hone wala token lo, dohraao" sabse kam mumkin tokens se zyada tokens use karta hai. Agar niyam hamesha best hai to -1 print karo.**

```
Input:
4
1 4 5 20

Output:
8
```

Amount 1 se 7 tak niyam kisi bhi aur tareeke jitna accha hai. 8 par wo pehle 5 leta hai, phir 3 bachte hain aur use 1 + 1 + 1 lagaana padta hai: 4 tokens. Par 4 + 4 se 8 sirf 2 tokens me ho jaata hai. To 8 pehla amount hai jahan niyam haarta hai.

## Samasya samjho

Ye problem us problem ka ulta hai jo hum me se zyadatar ne pehle dekha. S1 ke Indian coins wale problem me humein bataya gaya tha ki "sabse bada pehle" hamesha sahi hai aur humein bas use chalaana tha. Yahan hum niyam par bharosa nahi karte. Humein **wo pehli jagah dhoondhni hai jahan wo toot ta hai**, ya saabit karna hai ki wo kabhi nahi toot ta.

To har amount `x` ke liye 2 number hain:

- **`greedy[x]`**: cashier ka niyam kitne tokens use karta hai. Ye niyam se tay hai, isme koi choice nahi.
- **`best[x]`**: sabse kam tokens jo `x` ko kisi bhi tarah bhar sakte hain, values ke kisi bhi mel se.

Niyam best se kabhi behtar nahi hota, to hamesha `greedy[x] ≥ best[x]`. Humein **sabse chhota `x` chahiye jahan `greedy[x] > best[x]`**.

Solution ka aakaar, use jaanne se pehle:

```
for x = 1, 2, 3, ...: compute greedy[x] and best[x] -> the first x where they differ is the answer
if no x up to SOME LIMIT differs -> print -1
```

"Some limit" wale shabd hi poori problem hain. Amounts kabhi khatam nahi hote. Program sab check nahi kar sakta, to use kahin rukna padega, aur -1 print karna tabhi sahi hai jab us point ke aage koi fail hone wala amount na ho.

> **Note:** Jab bhi koi task kahe "agar kabhi nahi hota to -1 print karo" aur range ka ant nahi hai, to pehla sawaal hai: hum ruk kyun sakte hain? Ya to problem bound deta hai, ya humein ek bound dhoondhna hai aur use defend kar paana hai.

### Input ke baare me sawaal

- Kitni values? **1 se 10 tak.**
- Kya 1 hamesha hai? **Haan,** `c[1] = 1`. To har amount bhara ja sakta hai, aur niyam kabhi atakta nahi.
- Kitni badi? **1000 tak,** strictly badhte kram me.

### Output ke baare me sawaal

- Kya hamesha jawab hota hai? **Nahi.** Kai sets ke liye, jaise Indian coins, niyam hamesha best hai, aur hum -1 print karte hain.
- Kya kai amounts print ho sakte hain? **Nahi.** Sirf sabse chhota fail hone wala amount.
- 1 ya 2 values ke saath? Sirf `1` aur `c[2]` ke saath niyam hamesha best hai: koi bhi amount `q · c[2] + r` hai jahan `r < c[2]`, aur kam `c[2]` tokens lene se har ek ki jagah `c[2]` ones aa jaate hain. To jawab -1 hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** tokens `1 4 5 20` → `8`.

**Kyun ye example?** Failure ek beech wale token ki 2 copies hai, `4 + 4`, jo niyam ke 5 wale chunaav ko hara deti hai. Ye greedy ke galat hone ki classic tasveer hai: ek bada kadam jo ek ajeeb remainder chhod deta hai.

**Example 2:** tokens `1 2 5 10 20 50` → `-1`.

**Kyun ye example?** Ye "koi jawab nahi" wala case hai. In values ke liye niyam hamesha best hai, to jo program yahan koi number print kare usme bug hai. Ye ye bhi batata hai ki hamari search ko kisi point par rukna aur -1 print karna hoga.

**Example 3:** tokens `1 3 4` → `6`.

**Kyun ye example?** Yahan sabse bada token 4 hai, par pehla failure 6 hai: niyam `4 + 1 + 1` deta hai, 3 tokens, jabki `3 + 3` me 2 lagte hain. **Jawab har token se bada hai.** Ise yaad rakho; ye wo test hai jo samples me nahi hai.

Example 1 ko amount 1 se chalao aur dono number haath se bharo:

- `x = 1`: niyam `1`, 1 token. Best 1.
- `x = 2`: `1 + 1`, 2. Best 2.
- `x = 3`: `1 + 1 + 1`, 3. Best 3.
- `x = 4`: `4`, 1. Best 1.
- `x = 5`: `5`, 1. Best 1.
- `x = 6`: `5 + 1`, 2. Best 2.
- `x = 7`: `5 + 1 + 1`, 3. Best 3 (`4 + 1 + 1 + 1` buraa hai).
- `x = 8`: `5 + 1 + 1 + 1`, 4. Best 2 (`4 + 4`). **Dono alag hain.** Jawab 8 hai.

Observations:

- **`best[x]` ek chhota DP hai.** Best payment ka aakhri token koi value `v` hai, aur baaki `x - v` ka best payment hai. To `best[x] = 1 + min(best[x - v])` saare `v ≤ x` par, `best[0] = 0` ke saath.
- **`greedy[x]` bhi DP hai.** Niyam pehle `t` leta hai, sabse badi value `≤ x`, aur phir bas `x - t` par dobara chalta hai. To `greedy[x] = 1 + greedy[x - t]`.
- **Dono saste hain.** Har amount me zyada se zyada `m = 10` kadam.
- **Bas ek sawaal khula hai: kahan rukna hai.**

### Brute force

Brute force limit ke baare me chaalaak banne ki koshish nahi karta. Wo ek aisi limit leta hai jo har test ke liye saaf taur par kaafi door hai: `c[m]^2 + c[m]`. `c[m] = 1000` ke liye ye lagbhag 10^6 amounts hain, har ek me lagbhag 2 · 10 kadam, to lagbhag 2 · 10^7 kadam. C++ me theek, Python me kuch seconds.

```
far = c[m] * c[m] + c[m]
best[0] = 0
for x = 1 to far:
    best[x] = 1 + min over v <= x of best[x - v]
    run the rule on x by division: used = sum of (left / v), left = left % v, from the largest v down
    if used > best[x]: print x, stop
print -1
```

Ye "seedha sahi" kyun hai? Jo bhi amount ye check karta hai, uske liye dono number sabse seedhe tareeke se nikaalta hai. Kamzor jagah sirf limit hai: humne `c[m]^2` isliye chuna kyunki wo bahut bada hai, isliye nahi ki humne saabit kiya. Brute force ke liye ye theek hai. Uska kaam hai **chhote inputs par saaf taur par sahi hona**, taaki hum kisi tez idea ko usse compare kar sakein. `1 2 3` jaise set ke liye ye 12 tak check karta hai; 15 tak ki values ke liye 240 tak. Ye bahut chhote runs hain.

### Lalchane wale tez ideas, aur samples unhe kyun nahi pakadte

Ab ek smart limit ke baare me sochte hain. Yahan 2 ideas hain jo sahi lagte hain, aur dono saare 3 samples paas karte hain.

**Lalchana idea 1: sabse bade token par ruk jao.** "`c[m]` ke upar niyam pehle `c[m]` leta hai, aur baaki ek chhota amount hai jo hum check kar chuke. To kuch naya galat nahi ho sakta." Ye proof jaisa lagta hai. Samples par ye 8, -1 aur 14 print karta hai, sab sahi, kyunki 8 < 20 aur 14 < 30.

**Par ye galat jawab deta hai!** `1 3 4` ke liye ye 1 se 4 check karta hai, koi failure nahi milta aur -1 print karta hai. Sahi jawab 6 hai. "Proof" kahan toot ta hai? 6 par niyam 4 leta hai aur baaki 2 accha bharta hai. Par best payment, `3 + 3`, 4 use hi nahi karta. Argument sirf ye dikhata hai ki niyam **`c[m]` use karne wale payments me** sahi hai. `c[m]` ke upar ka best payment `c[m]` use kare, ye zaroori nahi.

**Lalchana idea 2: har token ki sirf 2 copies aazmao.** "Failures hamesha `4 + 4` ya `7 + 7` jaise dikhte hain: niyam bade token se aage nikal jaata hai, jabki 2 barabar beech wale tokens theek fit hote hain." Samples par ye 2, 8 wagairah aazmata hai, aur `1 4 5 20` ke liye 8 aur `1 7 10 30` ke liye 14 paata hai. Phir sahi.

**Par ye bhi galat jawab deta hai!** `1 3 4 5` ke liye pehla failure 7 hai: niyam `5 + 1 + 1` deta hai, 3 tokens, aur `4 + 3` me 2 lagte hain. Ye 2 tokens alag hain. Idea 2 6, 8 aur 10 aazmata hai, sab par niyam theek paata hai, aur -1 print karta hai.

Dono galtiyon ka sabak ek hai: **jo pattern 3 examples par fit ho, wo proof nahi hai.** Samples tumhara idea todne ke liye nahi chune gaye. Wo task samjhaane ke liye chune gaye.

> **Note:** Jab sample paas ho jaaye aur tumhe phir bhi apne reasoning par shak ho, to wahi shak stress test ka kaam hai. Isme 10 minute lagte hain aur ye sawaal ka jawab ek feeling ki jagah ek asli counterexample se deta hai.

### Stress test ise kaise pakadta hai

Stress test ko 3 hisse chahiye:

1. **Ek brute force** jo chhote inputs par saaf taur par sahi ho. Wo humare paas hai: `c[m]^2 + c[m]` tak check karo.
2. **Tez solution** jis par hume shak hai.
3. **Ek generator** jo ek **seed** se bahut saare chhote random inputs banaye, taaki koi bhi failure dobara banaya ja sake.

Phir ek loop dono ko input ke baad input par chalata hai aur pehle farak par ruk jaata hai. Ye raha poora kaam 1 C++ file me, "sabse bade token par ruko" wala idea `fast` ke andar. Values chhoti rakho (15 tak): chhote inputs chhote, padhne laayak counterexamples dete hain.

```cpp
#include <bits/stdc++.h>
using namespace std;

int firstFail(const vector<int>& c, int limit) {  // first x < limit where the rule loses, or -1
    vector<int> best(limit, 0), greedy(limit, 0);
    int top = 0;
    for (int x = 1; x < limit; x++) {
        while (top + 1 < (int)c.size() && c[top + 1] <= x) top++;
        greedy[x] = 1 + greedy[x - c[top]];
        best[x] = INT_MAX;
        for (int i = 0; i <= top; i++) best[x] = std::min(best[x], 1 + best[x - c[i]]);
        if (greedy[x] > best[x]) return x;
    }
    return -1;
}

int brute(const vector<int>& c) { return firstFail(c, c.back() * c.back() + c.back() + 1); }
int fast(const vector<int>& c) { return firstFail(c, c.back() + 1); }  // the idea we doubt

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int m = 2 + rng() % 3;                    // 2 to 4 values
        set<int> s = {1};
        while ((int)s.size() < m) s.insert(2 + rng() % 14);  // values up to 15
        vector<int> c(s.begin(), s.end());
        int want = brute(c), got = fast(c);
        if (want != got) {
            printf("seed %d:\n%d\n", seed, m);
            for (int v : c) printf("%d ", v);
            printf("\nbrute %d, fast %d\n", want, got);
            return 0;
        }
    }
    puts("no difference found");
}
```

Wahi loop Java me:

```java
import java.util.*;

public class Stress {
    static int firstFail(int[] c, int limit) {
        int[] best = new int[limit], greedy = new int[limit];
        int top = 0;
        for (int x = 1; x < limit; x++) {
            while (top + 1 < c.length && c[top + 1] <= x) top++;
            greedy[x] = 1 + greedy[x - c[top]];
            best[x] = Integer.MAX_VALUE;
            for (int i = 0; i <= top; i++) best[x] = Math.min(best[x], 1 + best[x - c[i]]);
            if (greedy[x] > best[x]) return x;
        }
        return -1;
    }

    static int brute(int[] c) { int k = c[c.length - 1]; return firstFail(c, k * k + k + 1); }
    static int fast(int[] c) { return firstFail(c, c[c.length - 1] + 1); }  // the idea we doubt

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int m = 2 + rng.nextInt(3);
            TreeSet<Integer> s = new TreeSet<>(List.of(1));
            while (s.size() < m) s.add(2 + rng.nextInt(14));
            int[] c = s.stream().mapToInt(Integer::intValue).toArray();
            int want = brute(c), got = fast(c);
            if (want != got) {
                System.out.println("seed " + seed + ": " + Arrays.toString(c) + " brute " + want + ", fast " + got);
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

Ye lagbhag turant ruk jaata hai. C++ loop seed 1 par `1 5 6` ke saath rukta hai (brute 10, fast -1), aur Java loop, jiske random numbers alag hain, seed 2 par `1 6 10` ke saath rukta hai (brute 12, fast -1). Dono asli counterexamples hain: `5 + 5` aur `6 + 6`.

Ab ise **shrink** karo: 1 value hatao, ya 1 value ghatao, aur dono ko phir chalao; badlaav tab rakho jab farak bana rahe. Ye haath se dohraane se, ya sabse badi value `2, 3, 4, ...` wale saare sets kram se aazmaane se, sabse chhote fail hone wale tests milte hain:

- **Sabse bade token par ruko:** `3` / `1 3 4`. Brute 6, fast -1.
- **Token ki sirf 2 copies:** `4` / `1 3 4 5`. Brute 7, fast -1.

Yahi chhote tests tum print karte ho, dekhte ho, aur unpar sochte ho. 3 values me poori galti dikh jaati hai.

### Optimal

To asal me kitni door dekhna hai? Coin systems ke baare me ek jaana-maana result hai (Kozen aur Zaks, 1994): **agar niyam kabhi fail hota hai, to uska sabse chhota fail hone wala amount `c[m-1] + c[m]` se kam hai.** Proof itna chhota hai ki follow kiya ja sake, aur ye sirf wahi use karta hai jo humare paas pehle se hai.

Maan lo `x` sabse chhota fail hone wala amount hai, aur `x ≥ c[m-1] + c[m]`. Har chhota amount niyam se optimal bharta hai.

1. Kyunki `x > c[m]`, niyam pehle `c[m]` leta hai, to `greedy[x] = 1 + greedy[x - c[m]]`.
2. **`x` ke kisi best payment me `c[m]` nahi hai.** Agar kisi me hota, to us token ko hatane se `x - c[m]` ka best payment bachta, to `best[x] = 1 + best[x - c[m]]`. Amount `x - c[m]` `x` se chhota hai, to wahan niyam optimal hai: `greedy[x - c[m]] = best[x - c[m]]`. Tab `greedy[x] = best[x]`, aur `x` fail nahi hota. Virodh.
3. To `x` ka best payment sirf `c[m-1]` tak ki values use karta hai. Usme se koi bhi token `v` lo. Tab `x - v ≥ x - c[m-1] ≥ c[m]`. Amount `x - v` `x` se chhota hai, to niyam use optimal bharta hai, aur kyunki `x - v ≥ c[m]`, niyam ka `x - v` wala payment **`c[m]` se shuru hota hai**.
4. `v` wapas daalo: isse `x` ka ek payment milta hai jisme `1 + best[x - v] = best[x]` tokens hain, to ye best payment hai, aur isme `c[m]` hai. Ye step 2 ko todta hai. Phir virodh.

To sabse chhota fail hone wala amount, agar hai, `c[m-1] + c[m]` se neeche hai. `x = 1 .. c[m-1] + c[m] - 1` check karna kaafi hai, aur agar koi fail nahi hota to -1 sahi hai. `m = 1` ke liye kuch check karna hi nahi.

Aur stress test bhi maanta hai: upar wala loop `fast` me is bound ke saath chalao, aur koi farak nahi milta. Ye proof ki jagah nahi leta, par ye ek mazboot ishaara hai ki humne kisi index me galti nahi ki.

Bound ko apne examples par check karo. `1 4 5 20` ke liye bound `5 + 20 = 25` hai, aur jawab 8 usse neeche hai. `1 3 4` ke liye ye 7 hai, aur jawab 6 usse neeche hai. `1 999 1000` ke liye ye 1999 hai, aur jawab 1998 hai, theek kinaare par: niyam 1998 ko `1000` plus 998 ones se bharta hai, jabki `999 + 999` me 2 lagte hain. To bound tight hai.

**C++: dono DP bound tak.**

```cpp
int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
vector<int> best(limit, 0), greedy(limit, 0);
int top = 0;
for (int x = 1; x < limit; x++) {
    while (top + 1 < m && c[top + 1] <= x) top++;
    greedy[x] = 1 + greedy[x - c[top]];
    int fewest = INT_MAX;
    for (int i = 0; i <= top; i++) fewest = std::min(fewest, best[x - c[i]]);
    best[x] = 1 + fewest;
    if (greedy[x] > best[x]) { cout << x << "\n"; return 0; }
}
cout << -1 << "\n";
```

`top` sirf aage badhta hai, kyunki `x` sirf badhta hai. `c[top]` sabse badi value `≤ x` hai, wo token jo niyam pehle leta hai.

**Java: wahi.**

```java
int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
int[] best = new int[limit], greedy = new int[limit];
int top = 0;
for (int x = 1; x < limit; x++) {
    while (top + 1 < m && c[top + 1] <= x) top++;
    greedy[x] = 1 + greedy[x - c[top]];
    int fewest = Integer.MAX_VALUE;
    for (int i = 0; i <= top; i++) fewest = Math.min(fewest, best[x - c[i]]);
    best[x] = 1 + fewest;
    if (greedy[x] > best[x]) { System.out.println(x); return; }
}
System.out.println(-1);
```

Arrays me `limit` boxes hain, 0 se `limit - 1` tak, aur `x - c[i]` kabhi negative nahi hota kyunki sirf `c[top] ≤ x` tak ki values use hoti hain.

## Code likho

Ye chapter ka blank-file problem hai: poora program tum likhte ho, input padhna bhi. Pehle sanity checks:

- Kya loop ka bound `c[m-1] + c[m]` hai (0-based code me `c[m-2] + c[m-1]`), aur kya `m = 1` par `c[-1]` padhne se bachte ho?
- Kya `best[0] = 0` hai, aur kya DP sirf `≤ x` values use karta hai?
- Kya `greedy[x]` **sabse badi** value `≤ x` use karta hai, `x` khud bhi jab `x` ek token ho?
- Kya tum **pehla** fail hone wala amount print karke ruk jaate ho?
- Kya loop bina failure ke khatam hone par -1 print hota hai?

[[code-tabs]]

Saare 5 programs `greedy` aur `best` saath me bharte hain aur pehle amount par rukte hain jahan dono alag hon. Sabse bada bound `999 + 1000` hai, to har number `int` me fit hai, aur kaam zyada se zyada lagbhag 2000 · 10 kadam hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 2 number saath-saath dekhte hain.

[[visual:token-dry-run]]

Amount 1 se 7 tak dono arrays maante hain. 8 par niyam 5 leta hai aur use 4 tokens lagte hain, jabki DP 2 dhoondhta hai, to 8 print hota hai.

**Time complexity:** O((c[m-1] + c[m]) · m), zyada se zyada lagbhag 2 · 10^4 kadam. Brute force O(c[m]^2 · m) karta hai, `c[m] = 1000` ke liye lagbhag 2 · 10^7 kadam.

**Space complexity:** 2 arrays ke liye O(c[m]).

Dilchasp observations:

- **Greedy bhi ek DP hai.** `greedy[x] = 1 + greedy[x - t]` jahan `t` sabse bada token `≤ x` hai. Ise is tarah dekhne se `best[x]` se compare 1 line ka kaam ban jaata hai.
- **Jawab har token se upar ho sakta hai.** `1 3 4` 6 par fail hota hai. `c[m]` ki koi bhi limit galat hai.
- **Bound `c[m-1] + c[m]` tight hai.** `1 999 1000` 1998 par fail hota hai.
- **Stress test ek shak ko 3 numbers ke example me badal deta hai.** Dono lalchane wale ideas 3 ya 4 values ke sets par fail hote hain.

Humne kaise test kiya:

- Brute force, `c[m]^2 + c[m]` tak check karke, ne har chhota test check kiya.
- Wo sets jinka pehla failure `c[m]` ke upar hai (`1 3 4`, `1 6 10`, `1 10 25`, aur generate kiye hue) "sabse bade token par ruko" idea ko pakadte hain.
- Wo sets jinka pehla failure kisi token ki 2 copies nahi hai (`1 5 6 9` aur generate kiye hue) "2 · c[i]" idea ko pakadte hain.
- Wo sets jahan niyam hamesha best hai (2 ki powers, odd values, multiples ki chain, Indian jaisi values) -1 output check karte hain.
- `1 999 1000` bound ka door wala sira check karta hai.

Aam galtiyan:

- Search ko `c[m]` par rok dena.
- Sirf khaas amounts aazmaana jaise `2 · c[i]` ya `c[i] + c[i+1]`.
- Bhool jaana ki `greedy[x]` ko sabse bada token `≤ x` lena hai, `< x` nahi.
- `m = 1` par `c[m-2]` padhna.
- Range ka aakhri fail hone wala amount print karna, pehle ki jagah.

Is chapter ke related problems: `compare-two-outputs` (stress test ka compare step, bilkul theek tarah), `floor-and-ceil-mean` (ek bug jo sirf negative inputs dikhaate hain), aur `seeded-generator-stats` (khud seeded generator).

Interview follow-ups:

- **Agar `m` bada ho, jaise 100, aur values 10^9 tak jaayein?** `c[m-1] + c[m]` tak ka DP bahut bada hai. Pearson (1994) ka ek O(m^3) test hai jo `c[i] - 1` ke greedy payments se kuch candidate amounts banata hai; ye baad me padhne ke liye accha topic hai.
- **Agar sirf amount nahi, payment bhi print karna ho?** Har `x` ke liye wo token store karo jisne `best[x]` diya, aur jawab se peeche chalo.
- **Agar koi token value gaayab ho, to kuch amounts bhare hi na ja sakein?** Tab `c[1]` 1 nahi hai, `best[x]` "impossible" ho sakta hai, aur niyam atak sakta hai. Dono ko "nahi bhar sakte" ke liye ek khaas value chahiye.
- **Fail hone wale test ko apne aap shrink kaise karoge?** Har value (1 ke alawa) hata kar aur har value 1 ghata kar dekho, jo badlaav abhi bhi fail kare use rakho, aur tab tak dohraao jab tak koi badlaav madad na kare.

**Revision card:** `greedy[x] = 1 + greedy[x - largest ≤ x]`, `best[x] = 1 + min best[x - v]`; `x < c[m-1] + c[m]` check karo; pehla `x` jahan `greedy > best`, warna -1; `c[m]^2` tak wale brute se stress karo.

**Jo niyam 3 samples par chal jaaye wo ek andaaza hai; ek brute, ek seeded generator aur ek compare loop us andaaze ko ya to ek bharose laayak proof me badal dete hain, ya ek 3 numbers ke counterexample me jise tum padh sako.**
