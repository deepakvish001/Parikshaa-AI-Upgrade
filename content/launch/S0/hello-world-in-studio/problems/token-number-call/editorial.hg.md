## Samasya

**Sinnar ki Annapurna ration shop parivaaron ko token number se bulaati hai. Number pehle se `t` me padha hua hai. Speaker ko ek line me `Token <t>, please come to counter 1.` bolna hai.**

```text
Input:  7
Output: Token 7, please come to counter 1.
```

Number fixed shuruaat `Token ` aur fixed ant `, please come to counter 1.` ke beech jaata hai.

## Samasya samjho

Chalo yahan dheere chalte hain. Aisa chhota problem ek achhi aadat seekhne ki sabse achhi jagah hai: statement padho, use chhote hisson me todo, aur code likhne se pehle kuch sawaal poochho.

Pehle 2 problems me variable ek shabd tha. Yahan wo ek number hai. Output me isse bahut kam badalta hai. Par do naye jaal aa jaate hain: number ke aas-paas extra spaces, aur uske aage zero.

> **Note:** Output me number bas uske digits hain. Number 7 ek hi character `7` ki tarah chhapta hai. Wo `07` ya `007` nahi hai, chahe dukaan ka display aisa dikhaye.

### Statement ko hisson me todo

Statement ke ye mukhya hisse hain. Har ek ko dheere padho.

- **"The token number is already read for you into the integer variable `t`."** Matlab hum khud kuch padhte nahi. Starter file ye karti hai. Hum sirf print karte hain.
- **"Print the call for it, exactly as shown."** Exactly ka matlab har letter, har space, comma aur full stop. Judge characters compare karta hai, matlab nahi.
- **"Print the number as it is, with no extra zeros in front."** Isliye `7` `7` hi rehta hai.

### Function ki shakal

Yahan koi function nahi hai. Starter ek program deta hai jisme `t` ready hai, aur hum ek line jodte hain. Saade shabdon me:

```text
given:  an integer t
do:     print one line made of three pieces
        1. "Token "
        2. the number t
        3. ", please come to counter 1."
```

Ab details sawaalon se check karte hain.

### Input ke baare me sawaal

**Sabse chhota token kya hai?** 1. Token 1 se shuru hote hain, 0 se nahi. Isliye hame kabhi `Token 0` nahi chhapna padta.

**Sabse bada token kya hai?** 999. Isliye `t` me 1, 2 ya 3 digits hote hain.

**Kya number me sign ho sakta hai, jaise `+7` ya `-7`?** Nahi. Input saade digits hain.

**Kya number ke aage zero ho sakte hain, jaise `007`?** Nahi. Input line me aage koi zero nahi hota. Ye isliye matter karta hai ki output me bhi nahi hone chahiye.

**Kya number `int` me aata hai?** Haan. Sabse badi value 999 hai. C, C++ aur Java me `int` lagbhag 2 billion tak ke numbers rakhta hai. Hame `long` nahi chahiye.

**Input line me kitne numbers hain?** Bilkul 1. Counter par sirf ek parivaar hai.

> **Note:** Ye sawaal chhote hain, par yahi wo aadat hai jo kaam aati hai. Bade problem me ek jawab, jaise "kya number negative ho sakta hai?", poora solution badal sakta hai. Har baar poochho, tab bhi jab problem aasaan lage.

### Output ke baare me sawaal

**Kitni lines chhapni hain?** Bilkul 1. Statement kehta hai ki hamesha bilkul ek token hota hai, isliye hamesha bilkul ek line hoti hai.

**Kya ek se zyada sahi output ho sakte hain?** Nahi. Vaakya fixed hai. Har `t` ke liye bilkul ek sahi line hai.

**Kya koi jawab na ho, aisa ho sakta hai?** Nahi. 1 se 999 tak har `t` ka jawab hai.

Ab output ko tukde-tukde dekho. Spaces bhi gino, kyunki judge ginta hai.

1. `Token`, capital `T` ke saath, phir **ek** space.
2. Number `t`, aage koi zero nahi.
3. Number ke turant baad comma `,`, usse pehle **koi** space nahi.
4. Ek space, phir `please come to counter 1`.
5. Bilkul aakhir me full stop `.`.

**Process.** Kuch compute karna nahi hai. Hum fixed text chhapte hain, phir number, phir aur fixed text. Counter hamesha 1 hai.

**Line ki lambai.** Pehla hissa, `Token `, 6 characters ka hai. Aakhri hissa, `, please come to counter 1.`, 27 characters ka hai. Dono mila kar 33 hue. Ab `t` ke digits jodo. Isliye 1, 2 ya 3 digits ke token par line 34, 35 ya 36 characters ki hoti hai. Is ginti ko hum baad me apna kaam check karne me use karenge.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain. Har input ke liye expected line likhte hain, aur batate hain ki ise kyun chuna.

**Udaharan 1:** `7` → `Token 7, please come to counter 1.`

Kyun ye example? Ye pehla sample hai. Ye number ke turant baad ka comma aur aakhir ka full stop dikhata hai. Ye 1 digit ka token bhi hai, sabse saada.

**Udaharan 2:** `1` → `Token 1, please come to counter 1.`

Kyun ye example? Ye sabse chhota token hai. Ab line me digit 1 do baar aata hai: ek `t` se aur ek fixed counter se. Sirf pehla input se aata hai. Agar koi galti se counter ko `t` se chhape, to token 1 ke liye sahi line milti hai, par baaki har token ke liye galat.

**Udaharan 3:** `100` → `Token 100, please come to counter 1.`

Kyun ye example? Ye zeros par khatam hota hai. Number ke ant ke zero asli digits hain aur rehne chahiye. Sirf aage ke zero galat hain.

**Udaharan 4:** `999` → `Token 999, please come to counter 1.`

Kyun ye example? Ye sabse bada token hai. Ye `int` me aaram se aata hai, isliye koi khaas type nahi chahiye.

### Kin examples ko detail me follow karenge?

Hum do examples chunte hain, itne chhote ki dimaag me rakh sako.

- `7` wo sample hai jo statement me dikhta hai. Ye ek digit ka hai, isliye follow karna aasaan hai.
- `505` me 3 digits hain aur beech me ek zero hai. Agar hamara idea wo zero rakhta hai, to shayad sahi hai.

Pehle `7` follow karenge, phir `505`.

### Observations

- Output wahi input number hai, dono taraf same fixed text ke saath. Fixed text kabhi input par depend nahi karta.
- Output ki lambai `t` ke digits ki ginti plus 33 hai.
- Counter number 1 fixed text ka hissa hai. Ye kabhi input se nahi aata.

> **Note:** Har problem speed ke baare me nahi hota. Kuch problems me, jaise isme, poori chunauti output ko character-by-character match karna hai. Text compare karne wala judge line ke andar ek extra space bhi maaf nahi karta, jaise `Token 7 ,`. (Line ke bilkul aakhir ke spaces ignore hote hain, jaise aapne `two-line-welcome` me dekha.)

### Example 1 haath se chalate hain: input 7

Hum khaali line se shuru karte hain aur use baayein se daayein banate hain. Har kadam ek tukda jodta hai.

1. Abhi line khaali hai.
2. Fixed shuruaat `Token ` jodo (shabd aur ek space). Line `Token ` hai, 6 characters ki.
3. Number jodo. Input `7` hai, isliye character `7` jodte hain. Line `Token 7` hai, 7 characters ki.
4. Fixed ant `, please come to counter 1.` jodo (27 characters). Line `Token 7, please come to counter 1.` hai, 34 characters ki.
5. Line chhapo, phir newline.

Lambai check karo: 1 digit plus 33 hota hai 34. Match ho gaya.

Output `Token 7, please come to counter 1.` hai.

### Example 2 haath se chalate hain: input 505

Wahi kadam, par 3 digits ke number ke saath.

1. Abhi line khaali hai.
2. `Token ` jodo. Line 6 characters ki hai.
3. Number jodo. Input `505` hai, isliye 3 characters `5`, `0`, `5` jodte hain. Zero rehta hai, kyunki wo beech ka asli digit hai. Line `Token 505` hai, 9 characters ki.
4. `, please come to counter 1.` jodo (27 characters). Line `Token 505, please come to counter 1.` hai, 36 characters ki.
5. Line chhapo, phir newline.

Lambai check karo: 3 digits plus 33 hota hai 36. Phir match hua.

Reference solution input `505` par `Token 505, please come to counter 1.` chhapta hai, wahi jo hamara haath ka result hai.

### Galat approach: print ko spaces lagane do

Bahut se beginners ye galat mod lete hain.

Python me beginner ye likhta hai, kyunki ye saaf dikhta hai:

```python
print("Token", t, ", please come to counter 1.")
```

`print` function aapke diye items ke beech ek space daal deta hai. Isliye 3 items ban jaate hain `Token`, phir ek space, phir `7`, phir ek space, phir `, please come to counter 1.`. Ab comma se pehle space aa gaya.

Do inputs par ye ye chhapta hai.

| Input | Galat program ka output | Expected output |
|---|---|---|
| `7` | `Token 7 , please come to counter 1.` | `Token 7, please come to counter 1.` |
| `42` | `Token 42 , please come to counter 1.` | `Token 42, please come to counter 1.` |

Comma se pehle ke space ko dhyaan se dekho. Wo sirf ek character hai, par line ab 34 ya 35 ki jagah 35 ya 36 characters ki hai. Judge Wrong Answer bolta hai, aur wo bhi bilkul pehle sample par.

**Seekh: jab comma ko number se chipakna ho, to line khud banao `+` ya f-string se, taaki har space aap chuno.**

### Aur galat mod, aur wo kya chhapte hain

Yahan teen aur galtiyan hain. Neeche ka har output wahi hai jo program sach me chhapta hai.

**Aage ke zero.** Ration shop ka display aksar `007` dikhata hai. Isliye C ka beginner `printf("Token %03d, ...", t)` likhta hai. `%03d` ka matlab: number ko kam se kam 3 characters me chhapo aur aage zero se bharo. Ye chhapta hai:

| Input | Galat program ka output | Expected output |
|---|---|---|
| `7` | `Token 007, please come to counter 1.` | `Token 7, please come to counter 1.` |
| `42` | `Token 042, please come to counter 1.` | `Token 42, please come to counter 1.` |
| `505` | `Token 505, please come to counter 1.` | `Token 505, please come to counter 1.` |

Ye 100 se 999 ke tokens par pass hota hai aur har chhote token par fail.

**Sample ko copy karna.** Learner statement me `Token 7, please come to counter 1.` dekhta hai aur wahi line jyon ki tyon chhap deta hai. Input `7` ke liye sahi hai. Input `42` ke liye ye ab bhi `Token 7, please come to counter 1.` chhapta hai, jo galat hai. Program ko variable `t` use karna hi hoga.

**Text aur number ko galat tool se jodna.** Python me `"Token " + t` fail hota hai jab `t` integer ho. Python `TypeError: can only concatenate str (not "int") to str` ke saath ruk jaata hai. Ye Runtime Error hai, aur kuch nahi chhapta.

C++ me `"Token " + t` kuch jodta nahi. `"Token "` 7 bytes ka ek block hai (6 letters aur ek end mark), aur `+ t` shuruaat ko `t` jagah aage khiska deta hai. `t = 3` ke liye `cout << "Token " + t` `en ` chhapta hai. `t = 7` ke liye ye block ke aakhir ke paar point karta hai, isliye jo chhapta hai wo undefined hai: kachra, ya crash. Agar poori chain likho, `string line = "Token " + t + ", please come to counter 1.";`, to compiler mana kar deta hai: Compilation Error. Ilaaj hai `to_string(t)`, ya `<<` se ek ke baad ek tukda.

> **Note:** Galat mod dhoondhne ke baad aap jaante ho ki sahi jawab kyun sahi hai. Achhi aadat hai ki aage badhne se pehle galat idea ko ek sample par chalao aur asli output dekho.

### Seedha tareeka

Problem itna seedha hai ki sirf ek samajhdaar idea hai. Poore ke liye, yahan sabse lamba tareeka hai, jo dikhata hai ki number chhapna matlab uske digits chhapna.

Token ko wahi text rakho jo padha, jaise `"7"`. Phir line ek-ek character karke banao: `Token ` ke 6 characters, token text ka har character, phir fixed ant ka har character. Result chhapo. Ye sahi hai, par lamba hai, aur har loop galti ki ek jagah hai.

Chhota idea ye hai. Har language number ko text ke bagal me chhap sakti hai. Hame line ko characters ki lambi zanjeer ki tarah nahi dekhna. Hum language ko 3 tukde dete hain aur wo unhe ek qatar me chhap deti hai. Pseudocode ye hai:

```text
READ t               (already done by the starter)
PRINT "Token " + t + ", please come to counter 1."
```

Har language tukde kaise jodti hai:

- **Python:** `"Token " + str(t) + ", please come to counter 1."`, ya f-string, `f"Token {t}, please come to counter 1."`. `str(t)` pehle number ko text bana deta hai.
- **Java:** `"Token " + t + ", please come to counter 1."`. Jab `+` ki ek taraf text ho, Java number ko aapke liye text bana deta hai.
- **C:** `printf("Token %d, please come to counter 1.\n", t)`. `%d` ek khaali jagah hai, aur `t` use bharta hai. Saada `%d`, `%03d` nahi.
- **C++:** `cout << "Token " << t << ", please come to counter 1." << "\n"`. Har `<<` ek tukda output me bhejta hai. Ye number ko digits ki tarah bhejta hai.

#### C++ me input padhna

Starter ne number pehle hi padh liya hai. Par aapko jaanna chahiye ki ye kaise hua, kyunki aage ke problems aapse ye khud karwayenge. Ye poora C++ program hai.

```cpp
#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    cout << "Token " << t << ", please come to counter 1." << "\n";
    return 0;
}
```

Chalo ise line by line padhte hain.

- `#include <iostream>` `cin` aur `cout` lata hai, input aur output ke tools.
- `using namespace std;` hame `std::cin` ki jagah `cin` likhne deta hai.
- `int t;` `t` naam ka ek dabba banata hai jo poora number rakhta hai.
- `cin >> t;` input ka agla poora number `t` me padhta hai. Teer ka rukh data ka bahaav dikhata hai: `cin` se `t` me. `cin` number se pehle spaces aur line breaks chhod deta hai, isliye `7` ke baad ka newline koi pareshani nahi deta.
- `cout << ... << "\n";` pieces ko kram se chhapta hai. Har `<<` agla tukda output me bhejta hai.
- `return 0;` kehta hai ki program theek se khatam hua.

`7`, `505` aur `999` par ye `Token 7, please come to counter 1.`, `Token 505, please come to counter 1.` aur `Token 999, please come to counter 1.` chhapta hai.

#### Java me input padhna

Parikshaa ka Java starter number aapke liye pehle hi padh leta hai. Ye uska main hissa hai, print wali line jodkar.

```java
public class Main {
    public static void main(String[] args) {
        In in = new In();
        int t = in.nextInt();
        System.out.println("Token " + t + ", please come to counter 1.");
    }
}
```

`In` starter ke neeche ek chhoti helper class hai. Ye input tez padhti hai, aur aapke liye chaar kaam karti hai.

- `BufferedReader` input ki poori line text ki tarah padhta hai, jaise `"7"`.
- `StringTokenizer` line ko spaces par shabdon me todta hai.
- `Integer.parseInt` text `"7"` ko number 7 banata hai.
- `in.nextInt()` ye teeno ek call me kar deta hai, isliye bas `int t = in.nextInt();` likhna hota hai.

`public class Main` wo dabba hai jisme program rehta hai. Judge `Main` naam ki class dhoondhta hai. `System.out.println(...)` text chhapta hai aur phir newline. Kyunki pehla piece text hai, `+` ke nishaan `t` ko uske digits me badal dete hain.

(Java me `Scanner` bhi hota hai. Wo saada hai par dheema, aur hamara code use nahi karta.)

#### Ek solved variant

Maan lo dukaan me ab 3 counters hain, aur input me doosra number `c` hai, counter. Tab vaakya `Token <t>, please come to counter <c>.` hai. Sirf ek cheez badalti hai: fixed `1` variable `c` ban jaata hai. Dono numbers ek line me space se alag hain, aur `cin >> t >> c;` unhe kram se padhta hai.

```cpp
#include <iostream>
using namespace std;

int main() {
    int t, c;
    cin >> t >> c;
    cout << "Token " << t << ", please come to counter " << c << "." << "\n";
    return 0;
}
```

Input `42 3` par ye `Token 42, please come to counter 3.` chhapta hai. `7 1` par ye `Token 7, please come to counter 1.` chhapta hai, jo hamara original sample hai. Java me wahi badlav `t` wali line ke baad `int c = in.nextInt();` hai. Jaal nahi badalte: comma se pehle space nahi, aur aage zero nahi.

#### Ye sahi kyun hai

Statement output ka har character fix karta hai, bas `t` ke digits ko chhod kar. Hamari line me wahi fixed pieces usi kram me hain, aur unke beech `t` ke digits hain, jo bilkul input ke digits hain. `%d`, `cout` ya `+` se chhapa integer sirf apne digits dikhata hai, positive number ke liye koi sign nahi aur koi padding nahi. Isliye humari chhapi line wahi line hai jo statement maangta hai, 1 se 999 tak har `t` ke liye.

## Code likho

Agar examples aur pseudocode saaf hain, to code chhota hota hai. Asli kaam sochna tha, type karna nahi.

Submit se pehle ye check karo:

- Kya maine variable `t` use kiya, sample ka 7 nahi?
- Kya `Token` aur number ke beech bilkul ek space hai?
- Kya comma number ke turant baad hai, usse pehle koi space nahi?
- Kya maine number saada chhapa, bina `%03d` ya kisi aur padding ke?
- Kya aakhir me full stop hai, aur counter 1 hai?
- Kya maine sirf ek line chhapi, usse pehle ya baad me kuch extra nahi?

[[code-tabs]]

> **Tip:** Python ka `print` items ko bina space ke bhi jod sakta hai: `print("Token ", t, ", please come to counter 1.", sep="")`. `sep` batata hai items ke beech kya jaaye, aur `end` batata hai newline ki jagah aakhir me kya jaaye. f-string phir bhi chhota hai.

## Jaancho aur seekho

Chalo sample `7` par code ka dry run karte hain. Dry run ka matlab hum computer ban kar har line ke baad har variable likhte jaate hain.

[[visual:token-dry-run]]

| Kadam | t | line | chhapa |
|---|---|---|---|
| read | `7` | – | – |
| build | `7` | `Token 7, please come to counter 1.` | – |
| print | `7` | `Token 7, please come to counter 1.` | `Token 7, please come to counter 1.` |

Ant me chhapa hua text expected output jaisa hi hai. `505` par dry run wahi 3 kadam follow karta hai, aur line me 2 digits zyada ho jaate hain.

**Time complexity kya hai?** O(1). Number me zyada se zyada 3 digits hain aur fixed text kabhi nahi badalta, isliye har token ke liye kaam utna hi chhota rehta hai.

**Space complexity kya hai?** O(1). Judi hui line me zyada se zyada 36 characters hain, aur wo kisi input ke saath nahi badhte.

### Judge kya keh sakta hai, aur kyun

Judge har run par ek chhota shabd deta hai. Is problem me galtiyan aur unke verdicts ye hain.

- **Wrong Answer:** comma se pehle space, commas wale `print` se. Aap dekhte ho `Token 7 , please come...`.
- **Wrong Answer:** aage zero, `%03d` se. Aap dekhte ho `Token 007, please come...`.
- **Wrong Answer:** `t` ki jagah sample ka token chhapa. Aap har input ke liye `Token 7, ...` dekhte ho.
- **Wrong Answer:** full stop chhoot gaya ya letter case galat. Aap dekhte ho `Token 7, please come to counter 1`.
- **Runtime Error:** Python me text aur integer ko `+` se jodna. Aap `TypeError` dekhte ho.
- **Compilation Error:** C++ me `string line = "Token " + t + ", please come to counter 1.";` (do text ke tukde `+` se nahi jud sakte), ya C, C++ ya Java me chhoota semicolon. Python me wahi galti Runtime Error ki tarah dikhti hai, kyunki Python pehle compile nahi hota.

Pehli chaar aam hain. Wo bina kisi error ke chalti hain, aur isiliye chhupi hui hain. Program khatam hota hai, aur judge Wrong Answer kehta hai. Jab number wali line par Wrong Answer dikhe, to pehle number ke bagal ke characters dekho. Zyaadatar bugs wahin rehte hain. Characters gino: line 34, 35 ya 36 ki honi chahiye, newline alag.

Yahan Time Limit Exceeded nahi dikhega: koi loop nahi hai. Agar program input me jitne numbers hain unse zyada padhta hai, to judge intezaar nahi karta. Python ka `input()` `EOFError` ke saath ruk jaata hai (Runtime Error), aur C++ `cin` extra variable ko 0 chhod deta hai (Wrong Answer). Sirf apne computer par, keyboard par, aisa program baitha intezaar karta hai.

**Dilchasp observations.**

- Output me text aur number aaraam se mil jaate hain. Judge sirf characters dekhta hai.
- Number ke ant ke zero asli hain. Aage ke zero kabhi nahi chhapte jab tak statement na kahe.
- Value ke aas-paas spaces Python me beginners ka sabse aam output bug hai.
- Ek galat idea aur ek sahi idea kuch inputs par same text chhap sakte hain. `%03d` wali galti 505 par sahi line deti hai aur 7 par galat. Isliye ek test ka pass hona ye saabit nahi karta ki aapka program sahi hai.

**Related sawaal.** Agla `roll-call-present` try karo: bada number aur comma ki jagah colon. `namaste-board` par wapas jaakar line ke beech ek shabd aur line ke beech ek number ko milao.

**Interview follow-up.** Agar display hamesha 3 digits dikhaye, `Token 007`, to? Tab `%03d` sahi tool ban jaata hai, aur Python me `f"{t:03d}"`. Aur agar input `007` ki tarah diya ho, to? `int` me padhne par zero gir jaate hain, isliye unhe rakhne ke liye text ki tarah padho. Ek line me do values aap `train-platform-board` me dekhoge.

**Output me number bas uske digits hain: uske aas-paas space tabhi jab format me ho, aur aage koi zero nahi.**
