## Samasya

**Asli chat log se turns ki saaf list banao.**

```text
Input
2
[{"at": 5, "who": "guest", "text": "Hello"}, {"at": 7, "who": "guest", "text": "Is 12 May free?"}, {"at": 9, "who": "guest", "text": "300 people"}]
[{"at": 1, "who": "helper", "text": "Welcome!"}, {"at": 3, "who": "guest", "text": "Any lift?"}, {"at": 4, "who": "helper", "text": "Yes, two."}, {"at": 8, "who": "guest", "text": "Good"}]

Output
[{"content": "Hello\nIs 12 May free?\n300 people", "role": "user"}]
[{"content": "Any lift?", "role": "user"}, {"content": "Yes, two.", "role": "assistant"}, {"content": "Good", "role": "user"}]
```

Case 1 mein guest ne kisi jawab se pehle teen baar likha, isliye teeno messages ek hi turn hain.

## Samasya samjho

- Model ke liye helper aur staff ek hi role hain, par staff ki baat par nishaan rehta hai.
- Note padosi jodne se pehle hi chhoot jaata hai.
- Khaali nateeja matlab koi intezaar nahi kar raha.

> **Note:** Kuch services padosiyon ko khud jod leti hain. Is par bharosa mat karo: agla customer doosra model use kar sakta hai.

## Hal tak pahuncho

### Example 1: sawaal ke beech mein ek note

Guest likhta hai `Any discount?`, Meena note karti hai `not under 45000`, guest jodta hai `Please`. Agar padosi milate waqt note wahin hai, to do user turns lagataar bante hain aur service mana kar deti hai. Isse bura, model guest ko sabse kam daam bata sakta hai.

**Kyun ye example?** Ye dikhata hai ki faisla kadmon ke kram se hota hai, sirf kadmon se nahi.

### Brute force

Log mein se baar baar sabse pehli entry nikalo, phir line ko guest aur office ke tukdon mein kaato. Sahi hai, par har khoj poora bacha hua log padhti hai.

### Optimal

Ek baar time se sort karo; Python barabar time walon ka kram rakhta hai. Entries par chalo, notes aur khaali text chhodo. Role aakhri turn jaisa ho to text wahin jodo. Warna naya turn kholo, par shuruaat mein assistant ka kabhi nahi. Ant mein aakhri role dekho.

## Code likho

Input padho, `to_turns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Aakhri reply kaat dena taaki list user par khatam ho. Tab guest ko purane sawaal ka doosra jawab milta hai.

**Pehle saaf karo, phir jodo, phir dono sire dekho.**
