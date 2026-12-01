## Samasya

**List ki pehli value ko aakhir me le jaao aur baaki har value ko ek jagah aage. Ye ek aise function me karo jo caller ki list ko khud badle.**

```text
Input                      Output
6                          205 150 333 47 89 101
101 205 150 333 47 89
```

Is hafte student `101` ne prayer karwayi, isliye `101` aakhir me jaata hai, aur `205` pehla ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Function array ko badle, ya naya lautaye?" yahi wo sawaal hai jis par ye samasya bani hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` student IDs ki **ek list** `a` milti hai.
- Jawab hai list ko **left me ek se ghumana**: `a_2 a_3 ... a_n a_1`.
- Function **kuch nahi lautata**. Use **`a` ko usi jagah badalna** hai. `main` call ke baad `a` print karta hai, isliye jo badlaav `main` ki list tak nahi pahunchta, wo kho jaata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void rotateLeftOnce(vector<int>& a) {
    // change the boxes of a: shift left by one
}
```

`&` hi chaabi hai. Iske bina `vector<int> a`, `main` ke vector ki **poori copy** hota; function copy ko ghumata, aur call khatam hote hi copy gayab ho jaati. `&` ke saath `a`, **`main` ke vector ka doosra naam** hai, isliye har badlaav asli list ka badlaav hai.

Java me `static void rotateLeftOnce(int[] a)` ko **reference** ki copy milti hai. Dono teer unhi dabbon ki taraf hain, isliye `a[i] = ...` caller ka array badalta hai. Par `a = new int[n]` sirf method ka apna teer hilata hai. Caller ko naya array kabhi nahi dikhega.

### List ke baare me sawaal

- Kya list me ek hi student ho sakta hai? **Haan**. Tab ghumayi hui list wahi rehti hai.
- Kya IDs repeat ho sakti hain? **Haan**, samasya iski ijaazat deti hai. Har value apni nayi jagah print hoti hai.
- IDs kitni badi hain? **`10^9` tak**, jo `int` me aa jaati hain.
- Kya list kabhi khaali hoti hai? **Nahi**, `n ≥ 1`.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces.
- Input wale hi numbers, bas naye kram me. Na kuch khota hai, na kuch judta hai.

> **Note:** "Kuch nahi khota" kisi bhi in-place badlaav ki achhi jaanch hai. Pehle aur baad me values gino. Agar pehli value gayab hai, to code ne use mita diya.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 2     ->  2 1
```

**Kyun ye example?** Ye sabse chhoti list hai jo badalti hai. Do students bas jagah badal lete hain.

```text
8 1 1 1  ->  1 1 1 8
```

**Kyun ye example?** Pehli value akela `8` hai. Agar code use kho deta hai, to output `1 1 1 1` ban jaata hai, aur galti aasani se dikhti hai.

```text
101 205 150 333 47 89  ->  205 150 333 47 89 101
```

**Kyun ye example?** Isme chhe alag values hain, isliye har dabba saaf badalta dikhta hai. Haath se chalane ke liye yahi lenge.

Kuch observations:

- Aakhri ko chhod kar har dabba `i`, dabba `i + 1` ki value leta hai.
- Aakhri dabbe ko **purani** pehli value milti hai.
- Jab hum `a[0] = a[1]` likhte hain, purana `a[0]` chala jaata hai. Isliye use **pehle bachana** hoga.

### Brute force

Sabse seedha idea: do slices se nayi list banao.

```python
b = a[1:] + a[:1]
```

Ye sahi hai, aur print hui line sahi hai. Par ye `n` values ki **doosri list** banata hai, aur caller ki list `a` kabhi nahi badalti. Samasya in-place badlaav maangti hai, aur list badalne wala function hi wo cheez hai jis par agle chapters bante hain.

### Optimal

Pehli value bachao, sabko left khiskao, bachayi value aakhir me rakho:

```python
def rotate_left_once(a):
    first = a[0]
    for i in range(len(a) - 1):
        a[i] = a[i + 1]
    a[len(a) - 1] = first
```

Chalo `101 205 150 333 47 89` par haath se chalate hain, index 0 se shuru karke:

- `first = 101`.
- `i = 0`: `a[0] = a[1] = 205`. List: `205 205 150 333 47 89`.
- `i = 1`: `a[1] = 150`. List: `205 150 150 333 47 89`.
- `i = 2`: `a[2] = 333`.
- `i = 3`: `a[3] = 47`.
- `i = 4`: `a[4] = 89`. List: `205 150 333 47 89 89`.
- `a[5] = first = 101`. List: `205 150 333 47 89 101`.

Ek pal ke liye list me `89` do baar hai. Ye theek hai: aakhri dabba ant me phir se likha jaata hai.

Ek galat raasta jo dekhna chahiye: pehli koshish aksar pehle loop chalati hai aur phir `a[n - 1] = a[0]` likhti hai. `8 1 1 1` par loop `1 1 1 1` deta hai, aur phir `a[3] = a[0] = 1`. `8` hamesha ke liye chala gaya, kyunki loop ne box 0 ko kisi ke padhne se pehle hi mita diya. **Seekh: kisi dabbe ko mitane se pehle poochho ki kya uski purani value abhi bhi chahiye. Agar haan, to pehle use ek variable me bacha lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ parameter par `&` hai? Haan: `vector<int>& a`.
- Kya `first` loop se pehle bacha liya? Haan.
- Kya loop `n - 2` par rukta hai, taaki `a[i + 1]` kabhi aakhir se aage na jaaye? Haan: `i + 1 < n`.
- Kya `n = 1` chalta hai? Haan: loop nahi chalta, aur `a[0] = first` wahi value wapas rakh deta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par caller ki list badalte dekhte hain: bachana, har khiskana, aur aakhri dabba.

[[visual:rotate-one-dry-run]]

### Time complexity kya hai?

`n - 1` kadam ka ek loop, har kadam `O(1)`, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: sirf variable `first`. Usi jagah kaam karne ka yahi fayda hai.

### Dilchasp observations

- In place ka matlab hai **doosri list nahi**, isliye uski jagah hume **ek bachayi value** chahiye. Mitane se pehle bachana kai in-place algorithms ki asli trick hai.
- Function `void` lautata hai, phir bhi uska ek nateeja hai: badli hui list. Ye sirf isliye chalta hai kyunki parameter ek reference hai.
- Java me `a[i]` badalna caller tak pahunchta hai, par `a` ko khud badalna nahi. Dabbe share hote hain; teer nahi.

### Aam galtiyan

- Loop ke baad `a[n - 1] = a[0]` likhna. Pehli value pehle hi kho chuki hai.
- `&` ke bina `vector<int> a`. Copy ghumti hai, `main` ki list nahi.
- Java me naya array banakar `a = r;` likhna. Caller ko abhi bhi purana array dikhta hai.
- Loop ko `n - 1` tak chalana aur `a[n]` padhna, list ke aakhir se aage.

### Edge cases jo hamare tests jaanchte hain

Ek student, do students, saari IDs barabar, ek akeli pehli ID aur uske baad repeats, badhti IDs, sabse badi ID `10^9`, aur `5·10^4` IDs wali lambi lists.

### Interview follow-ups

- "Right me ek se ghumao." Aakhri value bachao, aakhir se shuru ki taraf khiskao, aur bachayi value box 0 me rakho.
- "Left me `k` se ghumao." Ise `k` baar karne ki keemat `O(n·k)` hai. Ek tez tareeka `k % n` aur kuch reversals use karta hai, jo course me aage aata hai.

**Reflection naye idea ko purane se jodta hai: in-place badlaav wahi purani "bachao, phir mitao" wali swap trick hai, bas dabbon ki poori line par.**
