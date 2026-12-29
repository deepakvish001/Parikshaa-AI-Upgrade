Badi shaadi mein ek card nahi, poora **suite** banta hai: monogram, invitation, lifaafa, menu, name tags, thank-you card. Har part parivaar ke kuch shabdon se aur doosre parts se banta hai: invitation par monogram hota hai, lifaafe par invitation ka border. Drawing machine ko ek drawing mein do se paanch minute lagte hain.

**Customer ne kya dekha.** "Mrs Iyer raat nau baje ek phone number badalti hain, aur machine poora suite phir se banati hai: chaalis minute. Saadhe nau baje unhe purana number wapas chahiye, aur chaalis minute aur. Ek shaam mein main do parivaaron ka kaam kar paata hoon." Jo tasveerein nikalti hain wo sahi hain.

**Class `Suite(parts, draw)` ko** suite ke pieces baar baar dene **chahiye**, jab shabd aur ink badalte rehte hain.

- `parts` part ke naam se ek dict tak ka dict hai, jisme `kind` hai; `of`, wo list ki part kis kis se banta hai, kram se: shabdon ke naam ya doosre parts ke naam; aur `ink`, `True` agar wo parivaar ki ink mein chhapta hai. Parts kisi bhi kram mein hain, aur kabhi gol chakkar nahi banate.
- `draw(kind, inputs, ink)` ek drawing banata hai aur piece lautata hai, ek text. `inputs` un shabdon aur pieces ki list hai jinke naam `of` mein hain, usi kram mein. `ink` parivaar ki ink hai, ya `None` us part ke liye jiska `ink` `False` hai. Piece **in teen par tika hai, aur kisi par nahi**.
- `pieces(words, ink)` ek baar shuru mein aur har badlaav ke baad ek baar bulaya jaata hai, hamesha **saare** shabdon aur abhi ki ink ke saath. Har part ke naam se uske piece tak ka dict return karo.
- **Limit:** object ki poori zindagi mein **ek hi drawing do baar kabhi mat banwao**: wahi kind, wahi inputs usi kram mein, wahi ink. Ye wapas liye gaye badlaav par lagta hai, un do parts par jo ek hi drawing hain, aur us part par jo kai doosron ko chahiye. Iska matlab ye bhi hai: agar koi part naye sire se bana par pehle jaisa dikhta hai, to jo usse banta hai wo dobara nahi banta.

Program chalta hai. **`Suite` ko theek karo taaki wo limit mein rahe.** Uske aas paas ka program drawing machine banta hai aur un drawings ko ginta hai jo wo pehle bana chuka hai.
