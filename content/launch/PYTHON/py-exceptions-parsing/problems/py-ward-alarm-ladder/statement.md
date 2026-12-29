Build a family of hospital errors and say who must be told for each. Each one inherits from the one above it:

- `WardError` (a subclass of `Exception`)
  - `BedError`
    - `BedFullError`
      - `IsolationFullError`
    - `BedDirtyError`
  - `MedicineError`
    - `StockOutError`

**Write these seven classes and the function `triage(action)`.** `triage` calls `action()` and **returns** who must be told, for the **most exact** match:

- `action` returns normally: `ok`
- `IsolationFullError`: `isolate`
- any other `BedFullError`: `shift`
- any other `BedError`: `desk`
- `StockOutError`: `order`
- any other `MedicineError`: `chemist`
- any other `WardError`: `matron`
- any `LookupError` (such as `KeyError`, `IndexError`): `records`

Every other error is not yours: let it leave `triage`. The program around your code also makes new subclasses of your classes and raises them, and it asks whether one class is a subclass of another.
