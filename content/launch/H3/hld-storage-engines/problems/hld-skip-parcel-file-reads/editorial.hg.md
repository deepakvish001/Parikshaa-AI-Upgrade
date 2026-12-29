## Samasya

**Kuch marks dekh kar, parcel ka number rakhe bina, batao ki wo pakka nahi hai ya shayad hai.**

```text
Input     Output
14        found
10 2      no read
1 0       wasted read
3 1       4
add 12    wasted read
add 25    no read
find 12   2
find 36
find 62
marked
gone 25
find 25
clean
find 25
marked
```

`36` ka place 6 parcel `25` ke saath milta hai, par uska doosra place 9 off hai, isliye file kholne ki zaroorat nahi. `62` ke dono places `12` ki wajah se on hain: ye bekaar read hai, jiski ijaazat hai.

## Samasya samjho

- Off saboot hai, on sirf ishaara hai.
- Bekaar read thoda samay leta hai. Chhupa hua parcel customer ko galat jawab hota, isliye wo kabhi nahi hona chahiye.
- Parcel ke jaane par uske marks rehte hain, kyunki doosre parcel ko unki zaroorat ho sakti hai.

> **Note:** Size `places` marks hi rehta hai, chahe file me 10 parcels hon ya 10 lakh. Zyada parcels par sirf bekaar reads badhte hain.

## Hal tak pahuncho

### Example 1: mark off kyun nahi karte

8 places aur functions `n mod 8` aur `(2n + 1) mod 8` lo. Parcel 3 places 3 aur 7 on karta hai, parcel 11 bhi 3 aur 7. Agar parcel 3 jaaye aur hum uske marks off kar dein, to filter 11 ke liye pakka nahi kahega, jabki wo file me pada hai.

**Kyun ye example?** Same marks wale do parcels filter ko ek jaise dikhte hain. Use pata nahi chal sakta ki mark aur kise chahiye.

### Brute force

Saare parcels ke number rakho aur har sawaal par unke places phir nikaalo. Jawab wahi aate hain, par memory file ke saath badhti hai, aur wahi to bachani thi.

### Optimal

Marks ka ek array rakho. `add` saare functions ke places on karta hai; dobara on karne se kuch nahi badalta. `maybe` pehle off mark par ruk jaata hai. `rebuild` naye array se shuru hota hai, aur purane parcels ke marks sirf aise hi jaate hain.

## Code likho

Ek `ParcelFilter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) per add and per question hai aur extra space O(places) hai.

Aam galti: Koi ek mark on dekh kar shayad keh dena. Bhare hue filter me lagbhag har anjaan parcel ka ek mark on hota hai, isliye file lagbhag har baar khulti hai aur filter kuch nahi bachata.

**Dheemi file ke aage khada filter tumhe bekaar bhej sakta hai, par jo wahan hai usse kabhi rok nahi sakta.**
