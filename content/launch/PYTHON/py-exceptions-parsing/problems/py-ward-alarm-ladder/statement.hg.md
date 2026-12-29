Hospital errors ka parivaar banao aur batao har ek par kise bolna hai. Har ek apne upar wale se inherit karta hai:

- `WardError` (`Exception` ki subclass)
  - `BedError`
    - `BedFullError`
      - `IsolationFullError`
    - `BedDirtyError`
  - `MedicineError`
    - `StockOutError`

**Ye saat classes aur function `triage(action)` likho.** `triage` `action()` call karta hai aur **return karta hai** ki kise bolna hai, **sabse sateek** match ke hisaab se:

- `action` normal return kare: `ok`
- `IsolationFullError`: `isolate`
- koi aur `BedFullError`: `shift`
- koi aur `BedError`: `desk`
- `StockOutError`: `order`
- koi aur `MedicineError`: `chemist`
- koi aur `WardError`: `matron`
- koi bhi `LookupError` (jaise `KeyError`, `IndexError`): `records`

Baaki har error tumhara nahi: use `triage` se bahar jaane do. Tumhare code ke aas paas ka program tumhari classes ki nayi subclasses bhi banata hai aur raise karta hai, aur poochta hai ki ek class doosri ki subclass hai ya nahi.
