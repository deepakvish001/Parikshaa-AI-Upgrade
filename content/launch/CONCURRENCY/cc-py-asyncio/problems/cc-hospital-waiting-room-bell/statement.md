**Write `async def wait_turn(called, bell)`.** Both are `asyncio.Event` objects: the doctor calls the patient, or the ward bell says the doctor is leaving. Wait until **at least one** of them is set. Return `True` (seen) if the patient was called, else `False` (sent home). If both are set at the same moment, the patient is seen. After your function returns, it must leave nothing waiting on either event. There is no timeout: the bell is the only time limit.
n_hg: 2

The program starts one waiting patient each, then plays `m` moments. In one moment several names can be called and bells rung together. After each moment it prints who left. It then counts forgotten waiters and the patients still waiting, rings every bell and lets them go.
