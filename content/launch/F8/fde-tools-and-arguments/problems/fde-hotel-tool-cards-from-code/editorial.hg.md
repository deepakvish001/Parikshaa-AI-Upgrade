## Samasya

**Jo card model padhta hai, use usi function se banao jo sach mein chalta hai.**

```text
Input
1
"def book_room(guest: str, nights: int, bed: str = \"twin\"):\n \"\"\"Book a room for a guest.\"\"\"\n return None\n"

Output
{"description": "Book a room for a guest.", "name": "book_room", "parameters": {"bed": {"default": "twin", "type": "string"}, "guest": {"type": "string"}, "nights": {"type": "integer"}}, "required": ["guest", "nights"]}
```

`guest` aur `nights` ka default nahi hai, isliye required hain. `bed` apne default `"twin"` ke saath dikhta hai.

## Samasya samjho

- Docstring ka ab ek doosra reader hai, model. Pehla paragraph uske liye hai, baaki saathiyon ke liye.
- Default wala argument model chhod sakta hai, tab bhi jab default `None` ho.
- Chhupa argument tumhe bachata hai: model agar `_staff` likh sakta, to koi bhi guest manager ban sakta.

> **Note:** Asli cards mein har argument ka matlab bhi likha hota hai. Kai teams use docstring mein ya annotation ke paas likhti hain, yaani code wali jagah par hi.

## Hal tak pahuncho

### Example 1: cab mangane wala tool

Code hai `order_cab(place: str, _guest: str, seats: int = 0)`. Uske docstring mein khaali line ke neeche note hai "Uses the old phone list". Card mein `place` hai, required, aur `seats` default 0 ke saath. `_guest` aur wo note usme nahi hain.

**Kyun ye example?** Isme ek default hai jo Python mein false hai, aur do cheezein jo model ko nahi dikhni chahiye.

### Brute force

Code ko text ya tree ki tarah padho aur hisse nikaalo. Ye chalta hai, par tum wahi dohra rahe ho jo Python ne function banate waqt kar diya tha.

### Optimal

Signature par ek baar chalo. Aage underscore wale naam chhodo, annotation ka naam badlo, aur default ko `inspect.Parameter.empty` se milao. Description ke liye docstring ke words pehli khaali line tak jodo.

## Code likho

Input padho, `describe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length of the docstring + number of arguments) hai aur extra space O(number of arguments) hai.

Aam galti: Default hai ya nahi, ye poochhne ke liye `if p.default:` likhna. Tab `None`, `0` aur `False` "default nahi hai" gine jaate hain, aur model guest se wo cheezein poochta hai jinki hotel ko zaroorat hi nahi.

**Sach ek hi jagah rakho, aur model wahin se padhe.**
