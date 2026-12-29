## Samasya

**Bhare hue form se naya form banao, constructor ke dheeme step ke bina.**

```text
Input         Output
6             asha 0 jnv main-road
fill jnv      ravi 0 jnv main-road
name 1 asha
text 1
clone 1
name 2 ravi
text 2
```

Form 2 un sab cheezon se shuru hota hai jo form 1 mein hain. Phir sirf naam set hota hai, isliye school aur address wahi hain.

## Samasya samjho

- Form do raaston se banta hai: constructor, jo office se poochta hai, aur `clone()`, jo nahi poochta.
- Clone ek naya object hai. Usme wahi values shuruaat hain, koi judaav nahi.
- Bharne ke baad address form ka apna hai, isliye school ke jagah badalne ka us par asar nahi.

> **Note:** Isi ko prototype pattern kehte hain: taiyaar object agla object banata hai.

## Hal tak pahuncho

### Example 1: ek class teacher aur teen bachche

Teacher school `model` ka ek form bharti hai aur grade 4 likhti hai. Do clones ko naam `meena` aur `kabir` milte hain. Office ko 1 baar call hui. Ab `kabir` ka grade 5 karo to baaki do forms par 4 hi rehta hai.

**Kyun ye example?** Isme dono jaanchne wali baatein dikhti hain: calls ki ginti, aur ye ki forms ek doosre ko nahi chhoote.

### Brute force

Office ko form mein rakho aur `clone()` mein constructor call karo. Text aksar sahi dikhta hai, par har clone naye form jitna dheema hai, aur school ke move hone ke baad clone ka address form se alag ho jaata hai.

### Optimal

`clone()` ko `Form` ke andar rakho. Apne saare private fields sirf yahi class dekhti hai, isliye caller ko unhe jaanna nahi padta, aur baad mein juda field ek hi jagah copy hota hai. Java mein form lene wala private constructor, C++ mein copy constructor, Python mein `copy.copy`, aur JavaScript mein usi prototype wala naya object. Chaaron fields seedhi values hain, isliye unhe copy karna kaafi hai.

```text
  Form ------------------------------> «interface»
  name, grade, school, address          Office
  setName, setGrade, text              addressOf(school)
  clone() --.                             ^
    ^       |  a new Form,                |
    '-------'  the office is not asked   CityOffice (the program's)
```

## Code likho

Ek `Form` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1), no office call for a clone hai aur extra space O(1) for a form hai.

Aam galti: Form ko hi return kar dena. Pehle badlaav tak wo clone jaisa dikhta hai, phir do bachchon ka naam ek ho jaata hai.

**Jab banana dheema aur copy sasti ho, to object ko khud apni copy banane do.**
