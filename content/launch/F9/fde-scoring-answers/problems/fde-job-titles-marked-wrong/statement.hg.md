Ek recruitment desk hospitals ke liye nurses aur lab staff dhoondhta hai. Ek AI reader har resume se aakhri job title nikaalta hai. Desk chalane wali Meera ne use spreadsheet mein apni list se milaya: "Ye kehta hai ki zyada tar titles galat hain. Par main dekhti hoon to sahi hain!" Reader ne `STAFF  NURSE.` likha tha jahan uske paas `Staff Nurse` tha.

**`mark_titles(answers)` likho.** Har answer ek dict hai:

- `id`: resume ka number.
- `read`: reader ne jo diya, text ya `None`.
- `accepted`: wo texts jo Meera maanti hai. List khaali hai jab resume mein koi job likhi hi nahi.

`read` aur har accepted text ko ek hi tareeke se, isi kram mein saaf karo:

1. `unicodedata.normalize("NFKC", text)`. PDF ke text mein aksar juda hua letter `ﬁ` ya hard space hota hai; isse wo aam ban jaate hain.
2. Chhote letters.
3. Jahan kai spaces, tabs ya line breaks hon, wahan ek space.
4. **Ant** se spaces aur `.` `,` `;` `:` nishaan hatao, aur shuru se spaces. Baaki jagah ke nishaan rehte hain: `C++ trainer` aur `C trainer` ek nahi hain.

`accepted` mein texts hon to answer sahi hai jab saaf kiya hua `read` un mein se kisi ek saaf text ke barabar ho. `accepted` khaali ho to answer tabhi sahi hai jab kuch padha hi na gaya ho: `None`, ya aisa text jo cleaning ke baad khaali ho. Jahan koi title accepted hai wahan `None` galat hai.

Ek dict return karo jisme `right` (kitne), `wrong` (unki ids kram se) aur `rescued` (kram se, un sahi answers ki ids jo sirf cleaning ke baad kisi accepted text se milte hain: koi bhi accepted text theek `read` jaisa likha hua nahi hai) hon. Jo answer isliye sahi hai ki kuch padha hi nahi gaya, wo rescued mein kabhi nahi aata.
