## Samasya

**Batao ki person file khol sakta hai ya nahi, aur groups ki wo chain dikhao jo ye tay karti hai.**

```text
Input
1
{"groups": {"@appeals": ["@interns", "rohan"], "@interns": ["meera"], "@partners": ["vikram"]}, "asks": [{"person": "meera", "readers": ["@appeals", "@partners"], "walls": []}, {"person": "vikram", "readers": ["vikram", "@partners"], "walls": ["@appeals"]}, {"person": "rohan", "readers": ["@interns"], "walls": []}]}

Output
[{"open": true, "way": ["meera", "@interns", "@appeals"]}, {"open": true, "way": ["vikram"]}, {"open": false, "way": []}]
```

`@appeals` list mein hai. Usme `@interns` hai, aur `@interns` mein Meera, isliye raaste mein teen naam hain. Vikram ka apna naam sabse chhota raasta hai.

## Samasya samjho

- Group mein hona andar wale group se bahar wale tak jaata hai, ulta kabhi nahi.
- Wall padhne ke kisi bhi haq se mazboot hai.
- Raasta haan ya na jitna hi zaroori hai: wo partner ko batata hai ki kaunsa group theek karna hai.

> **Note:** Partner ko jawab dene se pehle unke saath raasta dekho. Aksar ek group ko ek dopahar ke liye doosre mein daala gaya tha aur log bhool gaye.

## Hal tak pahuncho

### Example 1: school jisme cricket team sports club mein hai

Asha `@team` mein hai, `@team` `@club` aur `@tour` mein, aur `@club` `@school` mein. List `@school` ke liye levels hain `@team`, phir `@club` aur `@tour`, phir `@school`: chaar naamon ka raasta.

**Kyun ye example?** Ek level par do groups dikhate hain ki agla level shuru hone se pehle pichhla poora hota hai.

### Brute force

Har group ko ab tak ka sabse achha raasta do, aur poori directory par tab tak chalo jab tak kuch behtar na ho. Circles ke saath bhi ye sahi hai, par har level ke liye har group ek baar aur padha jaata hai.

### Optimal

Directory ko ek baar ulta karo: har naam ke liye wo groups jinme wo hai, alphabetical kram mein. Phir raaston ki ek queue rakho jo person se shuru hoti hai. Pehla raasta lo; agar uska aakhri naam list mein hai, to wahi jawab hai. Warna har wo group jodo jo pehle nahi mila. Ye pehle walls ke liye karo, phir readers ke liye.

## Code likho

Input padho, `explain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g · m) per question hai aur extra space O(g · depth) hai.

Aam galti: Groups par chalna bina yaad rakhe ki kahan ho aaye. Ye us din tak chalta hai jab koi department ko uski apni team mein daal de, aur phir helper sabke liye atak jaata hai.

**Level by level jao, har group mein ek baar, aur walls se pehle poocho.**
