**Write `find_customer(patient, shop)`**: find the shop customer who is this patient.

An opticians' chain held an eye camp and asks which patients are already its customers. The front desk looks for the phone first, then the email, then the name with the city.

`patient` is a dict, `shop` a list of dicts. All have `id`, `phone`, `email`, `name` and `city`, already cleaned. `None` means missing.

At first the whole shop list is the candidates. Take three steps:

1. `phone`: the same phone
2. `email`: the same email
3. `name and city`: the same name **and** the same city

In each step look only among the candidates you still have:

- **exactly one** fits: this is the customer, stop;
- **two or more** fit: they are the candidates for the next step;
- **none** fits: the candidates stay as they were.

A missing field never fits, not even another missing field. Step 3 needs both the name and the city on both sides.

**Return** a dict with `how` and `ids`:

- customer found: `how` is the step's name (`"phone"`, `"email"` or `"name and city"`), `ids` holds that one id;
- not found, but some step had two or more: `how` is `"ask"`, `ids` holds the candidates left, in shop order;
- no step found anybody: `how` is `"new"`, `ids` is empty.
